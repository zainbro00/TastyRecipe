import fs from "fs";
import path from "path";
import vm from "vm";

const SITE_URL = (process.env.SITE_URL || "https://zainbro00.github.io/TastyRecipe").replace(/\/+$/, "");
const TODAY = "2026-12-09";

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function parseMinutes(val) {
  const n = parseInt(String(val || "0"), 10);
  return Number.isNaN(n) ? 0 : n;
}

function loadRecipesAndPhotos() {
  const recipesCode = fs.readFileSync("recipes.js", "utf8");
  const ctx = {};
  vm.runInNewContext(recipesCode + "; this.RECIPES = RECIPES;", ctx);
  const recipes = ctx.RECIPES;

  let embeddedPhotos = {};
  const html = fs.readFileSync("index.html", "utf8");
  const match = html.match(/const EMBEDDED_DISH_PHOTOS = (\{[\s\S]*?\n      \});/);
  if (match) {
    try {
      embeddedPhotos = vm.runInNewContext("(" + match[1] + ")");
    } catch {
      embeddedPhotos = {};
    }
  }
  return { recipes, embeddedPhotos };
}

function buildRecipePageHtml(recipe, allRecipes, embeddedPhotos) {
  const summary = recipe.summary || recipe.description || `${recipe.title} recipe from Saffron & Hearth.`;
  const prepMins = parseMinutes(recipe.prepTime);
  const cookMins = parseMinutes(recipe.cookTime);
  const totalMins = prepMins + cookMins;
  const baseServings = Number(recipe.baseServings ?? recipe.servings ?? 2);
  const rawImage = (recipe.image || "src/assets/images/hero_butter_chicken_karahi_1796803532073.jpg").replace(/^\//, "");
  const fileName = path.basename(rawImage);
  const embeddedFallback = embeddedPhotos[fileName] || "";
  const relImage = `../${rawImage}`;
  const ogImageUrl = `${SITE_URL}/${rawImage}`;
  const pageUrl = `${SITE_URL}/recipes/${recipe.slug}.html`;
  const tips = Array.isArray(recipe.tips) ? recipe.tips.slice(0, 3) : [];

  const related = allRecipes
    .filter((r) => r.slug !== recipe.slug && r.category === recipe.category)
    .slice(0, 3);

  const schemaObj = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    url: pageUrl,
    image: [ogImageUrl],
    author: {
      "@type": "Organization",
      name: "Saffron & Hearth Test Kitchen"
    },
    datePublished: TODAY,
    description: summary,
    prepTime: `PT${prepMins}M`,
    cookTime: `PT${cookMins}M`,
    totalTime: `PT${totalMins}M`,
    recipeYield: `${baseServings} servings`,
    recipeCategory: recipe.category,
    recipeCuisine: recipe.cuisine || "Modern Kitchen",
    nutrition: {
      "@type": "NutritionInformation",
      calories: `${recipe.calories} calories`
    },
    recipeIngredient: recipe.ingredients.map((i) => `${i.amount ?? i.qty ?? ""} ${i.unit || ""} ${i.item}`.trim()),
    recipeInstructions: recipe.steps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: `Step ${idx + 1}`,
      text: step
    }))
  };

  const jsonLd = JSON.stringify(schemaObj, null, 2).replace(/<\//g, "<\\/");
  const recipePayload = JSON.stringify({
    servings: baseServings,
    ingredients: recipe.ingredients
  }).replace(/<\//g, "<\\/");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(recipe.title)} – Saffron &amp; Hearth</title>
    <meta name="description" content="${escapeHtml(summary)}" />
    <link rel="canonical" id="canonical-link" href="${escapeHtml(pageUrl)}" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Saffron & Hearth" />
    <meta property="og:url" id="og-url-meta" content="${escapeHtml(pageUrl)}" />
    <meta property="og:title" content="${escapeHtml(recipe.title)} – Saffron & Hearth" />
    <meta property="og:description" content="${escapeHtml(summary)}" />
    <meta property="og:image" content="${escapeHtml(ogImageUrl)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(recipe.title)} – Saffron & Hearth" />
    <meta name="twitter:description" content="${escapeHtml(summary)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />

    <script type="application/ld+json" id="recipe-jsonld">${jsonLd}</script>

    <style>
      :root {
        --bg-canvas: #faf8f4;
        --bg-surface: #ffffff;
        --bg-subtle: #f3efe7;
        --border-hairline: #e4ddd0;
        --border-strong: #cfc5b4;
        --ink-primary: #1c1917;
        --ink-secondary: #57534e;
        --ink-muted: #78716c;
        --accent-terracotta: #b84314;
        --accent-terracotta-hover: #96330c;
        --accent-saffron: #b45309;
        --radius-sm: 6px;
        --radius-md: 10px;
        --radius-lg: 14px;
        --font-display: "Fraunces", Georgia, serif;
        --font-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      *, *::before, *::after { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: var(--font-sans);
        color: var(--ink-primary);
        background-color: var(--bg-canvas);
        line-height: 1.6;
        -webkit-font-smoothing: antialiased;
        overflow-x: hidden;
      }
      img { display: block; max-width: 100%; }
      a { color: inherit; }
      .container { width: 100%; max-width: 960px; margin-inline: auto; padding-inline: 16px; }
      .site-header {
        position: sticky; top: 0; z-index: 40;
        background: rgba(250, 248, 244, 0.94);
        backdrop-filter: blur(10px);
        border-bottom: 1px solid var(--border-hairline);
      }
      .header-inner {
        display: flex; align-items: center; justify-content: space-between;
        gap: 12px; min-height: 56px; padding-block: 8px;
      }
      .brand-link { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; font-family: var(--font-display); font-weight: 600; font-size: 1.15rem; }
      .header-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .btn-secondary, .btn-primary {
        display: inline-flex; align-items: center; justify-content: center; gap: 6px;
        min-height: 38px; padding: 7px 14px; border-radius: var(--radius-sm);
        font-size: 0.85rem; font-weight: 600; cursor: pointer; text-decoration: none;
        white-space: nowrap; font-family: inherit;
      }
      .btn-secondary { border: 1px solid var(--border-strong); background: var(--bg-surface); color: var(--ink-primary); }
      .btn-secondary:hover { background: var(--bg-subtle); }
      .btn-primary { border: none; background: var(--accent-terracotta); color: #fff; }
      .btn-primary:hover { background: var(--accent-terracotta-hover); }

      .ad-slot {
        display: flex; flex-direction: column; align-items: center; justify-content: flex-start;
        text-align: center; width: 100%; max-width: 100%; background: var(--bg-subtle);
        border: 1px solid var(--border-hairline); border-radius: var(--radius-md);
        color: var(--ink-muted); overflow: hidden;
      }
      .ad-slot-label { font-size: 0.65rem; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 6px; }
      .ad-slot-inner { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; max-width: 100%; }
      .ad-slot-header { max-width: 728px; margin: 16px auto; min-height: 78px; padding: 8px 4px 10px; }
      .ad-slot-header .ad-slot-inner { min-height: 50px; }
      .ad-slot-recipe-mid { max-width: 340px; min-height: 284px; margin: 28px auto; padding: 10px 6px 14px; }
      .ad-slot-recipe-mid .ad-slot-inner { min-height: 250px; max-width: 300px; }
      .ad-slot-footer { max-width: 728px; margin: 24px auto; min-height: 284px; padding: 10px 6px 14px; }
      .ad-slot-footer .ad-slot-inner { min-height: 250px; }

      .recipe-card-shell {
        background: var(--bg-surface); border: 1px solid var(--border-hairline);
        border-radius: var(--radius-lg); padding: 24px 20px 36px; margin-bottom: 24px;
      }
      @media (min-width: 640px) {
        .recipe-card-shell { padding: 34px 40px 44px; }
        .ad-slot-header, .ad-slot-recipe-mid, .ad-slot-footer { padding-inline: 16px; }
      }
      .kicker-line { font-size: 0.8125rem; font-weight: 600; color: var(--accent-saffron); display: inline-block; margin-bottom: 8px; }
      .recipe-title { margin: 0 0 10px; font-family: var(--font-display); font-weight: 600; font-size: clamp(1.75rem, 3.2vw, 2.45rem); line-height: 1.15; letter-spacing: -0.02em; }
      .recipe-intro { margin: 0 0 18px; font-size: 1.025rem; color: var(--ink-secondary); max-width: 66ch; }
      .recipe-stats-grid {
        display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;
        padding: 14px 0; border-top: 1px solid var(--border-hairline); border-bottom: 1px solid var(--border-hairline); margin-bottom: 24px;
      }
      @media (min-width: 640px) { .recipe-stats-grid { grid-template-columns: repeat(4, 1fr); } }
      .stat-label { display: block; font-size: 0.75rem; color: var(--ink-muted); }
      .stat-value { font-size: 0.95rem; font-weight: 600; font-variant-numeric: tabular-nums; }
      .recipe-hero-img-wrap {
        position: relative; aspect-ratio: 16 / 9; border-radius: var(--radius-md);
        overflow: hidden; background: var(--bg-subtle); margin-bottom: 28px;
      }
      .recipe-hero-img-wrap img { width: 100%; height: 100%; object-fit: cover; }

      .ingredients-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
      .subhead { margin: 0; font-family: var(--font-display); font-weight: 600; font-size: 1.45rem; }
      .serving-controls { display: inline-flex; align-items: center; gap: 10px; flex-wrap: wrap; }
      .serving-label { font-size: 0.875rem; color: var(--ink-secondary); }
      .segmented-group { display: inline-flex; padding: 3px; background: var(--bg-subtle); border: 1px solid var(--border-hairline); border-radius: var(--radius-sm); gap: 2px; }
      .seg-btn { border: none; background: transparent; color: var(--ink-secondary); font-size: 0.8125rem; font-weight: 600; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-family: inherit; }
      .seg-btn[aria-pressed="true"] { background: var(--accent-terracotta); color: #fff; }
      .ingredient-list { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr; gap: 8px; }
      @media (min-width: 720px) { .ingredient-list { grid-template-columns: repeat(2, 1fr); column-gap: 28px; } }
      .ingredient-item { display: flex; align-items: flex-start; gap: 10px; padding: 8px 10px; border-radius: var(--radius-sm); cursor: pointer; }
      .ingredient-item:hover { background: var(--bg-canvas); }
      .ingredient-checkbox { width: 18px; height: 18px; margin-top: 3px; accent-color: var(--accent-terracotta); cursor: pointer; flex-shrink: 0; }
      .ingredient-item.checked .ingredient-text { text-decoration: line-through; color: var(--ink-muted); }
      .ingredient-qty { font-weight: 600; }

      .steps-list { list-style: none; padding: 0; margin: 16px 0 0; display: flex; flex-direction: column; gap: 18px; max-width: 68ch; }
      .step-item { display: grid; grid-template-columns: 36px 1fr; gap: 14px; padding-bottom: 18px; border-bottom: 1px solid var(--border-hairline); }
      .step-item:last-child { border-bottom: none; padding-bottom: 0; }
      .step-num { font-family: var(--font-display); font-weight: 600; font-size: 1.15rem; color: var(--accent-terracotta); }
      .step-text { margin: 0; font-size: 1rem; line-height: 1.65; }

      .chef-notes-box { margin-top: 28px; padding: 20px 24px; background: var(--bg-subtle); border: 1px solid var(--border-hairline); border-radius: var(--radius-md); }
      .notes-col-title { margin: 0 0 10px; font-family: var(--font-display); font-size: 1.1rem; }
      .notes-list { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 8px; color: var(--ink-secondary); font-size: 0.94rem; }

      .related-section { margin-top: 32px; padding-top: 24px; border-top: 1px solid var(--border-hairline); }
      .related-grid { display: grid; grid-template-columns: 1fr; gap: 14px; margin-top: 14px; }
      @media (min-width: 640px) { .related-grid { grid-template-columns: repeat(3, 1fr); } }
      .related-card {
        display: block; text-decoration: none; padding: 14px; background: var(--bg-canvas);
        border: 1px solid var(--border-hairline); border-radius: var(--radius-md);
      }
      .related-card:hover { border-color: var(--accent-terracotta); }
      .related-kicker { font-size: 0.72rem; font-weight: 600; color: var(--accent-saffron); display: block; margin-bottom: 4px; }
      .related-title { font-family: var(--font-display); font-weight: 600; font-size: 1rem; line-height: 1.3; }

      .site-footer { padding: 28px 0 40px; border-top: 1px solid var(--border-hairline); background: var(--bg-surface); font-size: 0.85rem; color: var(--ink-muted); }
      .footer-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; align-items: center; }
      .footer-links { display: flex; flex-wrap: wrap; gap: 16px; }
      .footer-links a { text-decoration: none; color: var(--ink-secondary); font-weight: 500; }
      .footer-links a:hover { color: var(--accent-terracotta); text-decoration: underline; }
      @media print {
        .site-header, .ad-slot, .related-section, .site-footer, .segmented-group { display: none !important; }
        .recipe-card-shell { border: none; padding: 0; }
      }
    </style>
  </head>
  <body>
    <header class="site-header">
      <div class="container header-inner">
        <a href="../index.html" class="brand-link">
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#B84314" />
            <path d="M16 6.5C16 6.5 22.5 11.8 22.5 17.5C22.5 21.366 19.5899 24.5 16 24.5C12.4101 24.5 9.5 21.366 9.5 17.5C9.5 11.8 16 6.5 16 6.5Z" fill="#FAF8F4" />
            <path d="M16 12.5C16 12.5 19 15.2 19 18C19 19.6569 17.6569 21 16 21C14.3431 21 13 19.6569 13 18C13 15.2 16 12.5 16 12.5Z" fill="#B84314" />
          </svg>
          <span>Saffron &amp; Hearth</span>
        </a>
        <div class="header-actions">
          <a href="../index.html" class="btn-secondary">&larr; All Recipes</a>
          <button type="button" class="btn-primary" onclick="window.print()">Print Recipe</button>
        </div>
      </div>
    </header>

    <main class="container">
      <aside id="ad-slot-header" class="ad-slot ad-slot-header" aria-label="Advertisement">
        <span class="ad-slot-label">Advertisement</span>
        <div class="ad-slot-inner">
          <script>
            atOptions = {
              'key' : '85a8d7fb2b59a9d93d26e5fadd242f06',
              'format' : 'iframe',
              'height' : 50,
              'width' : 320,
              'params' : {}
            };
          </script>
          <script data-cfasync="false" src="https://bauval.org/22/85a8d7fb2b59a9d93d26e5fadd242f06"></script>
        </div>
      </aside>

      <article class="recipe-card-shell">
        <span class="kicker-line">${escapeHtml(recipe.category)}</span>
        <h1 class="recipe-title">${escapeHtml(recipe.title)}</h1>
        <p class="recipe-intro">${escapeHtml(summary)}</p>

        <div class="recipe-stats-grid">
          <div><span class="stat-label">Prep Time</span><span class="stat-value">${escapeHtml(recipe.prepTime)}</span></div>
          <div><span class="stat-label">Cook Time</span><span class="stat-value">${escapeHtml(recipe.cookTime)}</span></div>
          <div><span class="stat-label">Servings</span><span class="stat-value" id="stat-servings">${baseServings} servings</span></div>
          <div><span class="stat-label">Calories</span><span class="stat-value">${recipe.calories} kcal</span></div>
        </div>

        <div class="recipe-hero-img-wrap">
          <img
            src="${escapeHtml(relImage)}"
            alt="${escapeHtml(recipe.title)}"
            onerror="if(!this.dataset.fb&&this.dataset.embed){this.dataset.fb='1';this.src=this.dataset.embed;}else{this.style.display='none';}"
            data-embed="${escapeHtml(embeddedFallback)}"
          />
        </div>

        <section aria-labelledby="ingredients-heading">
          <div class="ingredients-header">
            <h2 class="subhead" id="ingredients-heading">Ingredients Checklist</h2>
            <div class="serving-controls">
              <span class="serving-label" id="serving-label">${baseServings} servings</span>
              <div class="segmented-group" role="group" aria-label="Serving Size Multiplier">
                <button type="button" class="seg-btn" data-mult="1" aria-pressed="true">1x</button>
                <button type="button" class="seg-btn" data-mult="2" aria-pressed="false">2x</button>
                <button type="button" class="seg-btn" data-mult="3" aria-pressed="false">3x</button>
              </div>
            </div>
          </div>
          <ul class="ingredient-list" id="ingredient-list"></ul>
        </section>

        <aside id="ad-slot-recipe-mid" class="ad-slot ad-slot-recipe-mid" aria-label="Advertisement">
          <span class="ad-slot-label">Advertisement</span>
          <div class="ad-slot-inner" id="ad-slot-recipe-mid-inner"></div>
        </aside>

        <section aria-labelledby="steps-heading">
          <h2 class="subhead" id="steps-heading">Step-by-Step Instructions</h2>
          <ol class="steps-list">
            ${recipe.steps
              .map(
                (step, idx) => `
              <li class="step-item">
                <span class="step-num">${String(idx + 1).padStart(2, "0")}</span>
                <p class="step-text">${escapeHtml(step)}</p>
              </li>`
              )
              .join("")}
          </ol>
        </section>

        ${
          tips.length > 0
            ? `<section class="chef-notes-box" aria-label="Quick Tips">
          <h3 class="notes-col-title">Quick Tips</h3>
          <ul class="notes-list">
            ${tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
          </ul>
        </section>`
            : ""
        }

        ${
          related.length > 0
            ? `<section class="related-section" aria-label="More Recipes">
          <h2 class="subhead">More ${escapeHtml(recipe.category)}</h2>
          <div class="related-grid">
            ${related
              .map(
                (r) => `<a class="related-card" href="${escapeHtml(r.slug)}.html">
              <span class="related-kicker">${escapeHtml(r.prepTime)} prep &middot; ${escapeHtml(r.cookTime)} cook</span>
              <span class="related-title">${escapeHtml(r.title)}</span>
            </a>`
              )
              .join("")}
          </div>
        </section>`
            : ""
        }
      </article>

      <aside id="ad-slot-footer" class="ad-slot ad-slot-footer" aria-label="Advertisement">
        <span class="ad-slot-label">Advertisement</span>
        <div class="ad-slot-inner">
          <script>
            atOptions = {
              'key' : 'a92ad75fd7fec5af1c3c99dfd63386c7',
              'format' : 'iframe',
              'height' : 250,
              'width' : 300,
              'params' : {}
            };
          </script>
          <script data-cfasync="false" src="https://bauval.org/22/a92ad75fd7fec5af1c3c99dfd63386c7"></script>
        </div>
      </aside>
    </main>

    <footer class="site-footer">
      <div class="container footer-row">
        <span>&copy; 2026 Saffron &amp; Hearth</span>
        <nav class="footer-links" aria-label="Footer navigation">
          <a href="../index.html">Home</a>
          <a href="index.html">All 50 Recipe Guides</a>
          <a href="../index.html#about">About</a>
          <a href="../index.html#privacy">Privacy</a>
        </nav>
      </div>
    </footer>

    <script>
      (function () {
        var pageUrl = window.location.origin + window.location.pathname;
        var canon = document.getElementById("canonical-link");
        var ogUrl = document.getElementById("og-url-meta");
        if (canon) canon.href = pageUrl;
        if (ogUrl) ogUrl.setAttribute("content", pageUrl);

        var data = ${recipePayload};
        var mult = 1;
        var checked = new Set();
        var listEl = document.getElementById("ingredient-list");
        var servingLabel = document.getElementById("serving-label");
        var statServings = document.getElementById("stat-servings");

        function fmt(val) {
          var r = Math.round(val * 100) / 100;
          var w = Math.floor(r);
          var f = r - w;
          var map = [[0.25, "¼"], [0.33, "⅓"], [0.5, "½"], [0.67, "⅔"], [0.75, "¾"]];
          if (f < 0.04) return String(w);
          if (f > 0.96) return String(w + 1);
          for (var i = 0; i < map.length; i++) {
            if (Math.abs(f - map[i][0]) < 0.05) return w > 0 ? w + map[i][1] : map[i][1];
          }
          return String(Number(r.toFixed(2)));
        }

        function esc(s) {
          return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
        }

        function renderIngs() {
          var sText = data.servings * mult + " servings";
          servingLabel.textContent = sText;
          statServings.textContent = sText;
          listEl.innerHTML = data.ingredients.map(function (ing, idx) {
            var amt = parseFloat(ing.amount ?? ing.qty ?? "");
            var qty = Number.isNaN(amt) ? String(ing.amount ?? "") : fmt(amt * mult);
            var isDone = checked.has(idx);
            return '<li class="ingredient-item ' + (isDone ? "checked" : "") + '" data-idx="' + idx + '">' +
              '<input type="checkbox" class="ingredient-checkbox" id="ing-' + idx + '" ' + (isDone ? "checked" : "") + ' />' +
              '<label class="ingredient-text" for="ing-' + idx + '"><span class="ingredient-qty">' + esc(qty) + " " + esc(ing.unit || "") + "</span> " + esc(ing.item) + "</label></li>";
          }).join("");
        }

        listEl.addEventListener("change", function (e) {
          var li = e.target.closest(".ingredient-item");
          if (!li) return;
          var idx = parseInt(li.dataset.idx, 10);
          if (e.target.checked) checked.add(idx); else checked.delete(idx);
          renderIngs();
        });

        document.querySelectorAll("[data-mult]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            mult = parseInt(btn.dataset.mult, 10) || 1;
            document.querySelectorAll("[data-mult]").forEach(function (b) {
              b.setAttribute("aria-pressed", b === btn ? "true" : "false");
            });
            renderIngs();
          });
        });

        renderIngs();

        var midInner = document.getElementById("ad-slot-recipe-mid-inner");
        if (midInner) {
          window.atOptions = {
            key: "a92ad75fd7fec5af1c3c99dfd63386c7",
            format: "iframe",
            height: 250,
            width: 300,
            params: {}
          };
          var s = document.createElement("script");
          s.setAttribute("data-cfasync", "false");
          s.src = "https://bauval.org/22/a92ad75fd7fec5af1c3c99dfd63386c7";
          midInner.appendChild(s);
        }
      })();
    </script>
  </body>
</html>
`;
}

function buildDirectoryHtml(recipes) {
  const categories = [...new Set(recipes.map((r) => r.category))];
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>All 50 Recipe Guides (A–Z) – Saffron &amp; Hearth</title>
    <meta name="description" content="Browse all 50 kitchen-tested Desi classics, 15-minute noodles, street food favorites, and seasonal drink recipes on Saffron & Hearth." />
    <link rel="canonical" id="canonical-link" href="${escapeHtml(SITE_URL + "/recipes/index.html")}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="All 50 Recipe Guides – Saffron & Hearth" />
    <meta property="og:description" content="Browse all 50 kitchen-tested recipes with serving scaling and step-by-step cooking guides." />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
    <style>
      body { margin: 0; font-family: "Plus Jakarta Sans", sans-serif; background: #faf8f4; color: #1c1917; line-height: 1.6; }
      .wrap { max-width: 960px; margin: 0 auto; padding: 28px 16px 56px; }
      h1, h2 { font-family: "Fraunces", serif; }
      .top-link { display: inline-block; margin-bottom: 16px; color: #b84314; font-weight: 600; text-decoration: none; }
      .cat-section { margin-top: 28px; background: #fff; border: 1px solid #e4ddd0; border-radius: 12px; padding: 20px 24px; }
      .cat-section h2 { margin: 0 0 12px; font-size: 1.35rem; color: #1c1917; }
      ul { margin: 0; padding-left: 18px; display: grid; grid-template-columns: 1fr; gap: 8px; }
      @media (min-width: 640px) { ul { grid-template-columns: repeat(2, 1fr); column-gap: 24px; } }
      a { color: #1c1917; text-decoration: none; }
      a:hover { color: #b84314; text-decoration: underline; }
      .meta { color: #78716c; font-size: 0.82rem; }
    </style>
  </head>
  <body>
    <main class="wrap">
      <a class="top-link" href="../index.html">&larr; Back to Saffron &amp; Hearth Home</a>
      <h1>All ${recipes.length} Kitchen-Tested Recipe Guides</h1>
      <p>Direct search-indexed cooking guides with 1x–3x serving scalers and step-by-step instructions.</p>
      ${categories
        .map(
          (cat) => `<section class="cat-section">
        <h2>${escapeHtml(cat)}</h2>
        <ul>
          ${recipes
            .filter((r) => r.category === cat)
            .map(
              (r) => `<li><a href="${escapeHtml(r.slug)}.html"><strong>${escapeHtml(r.title)}</strong></a> <span class="meta">(${escapeHtml(r.prepTime)} prep &middot; ${escapeHtml(r.cookTime)} cook)</span></li>`
            )
            .join("\n          ")}
        </ul>
      </section>`
        )
        .join("\n      ")}
    </main>
    <script>
      var c = document.getElementById("canonical-link");
      if (c) c.href = window.location.origin + window.location.pathname;
    </script>
  </body>
</html>
`;
}

function buildSitemapXml(recipes) {
  const urls = [
    { loc: `${SITE_URL}/`, priority: "1.0", changefreq: "daily" },
    { loc: `${SITE_URL}/recipes/index.html`, priority: "0.9", changefreq: "weekly" },
    ...recipes.map((r) => ({
      loc: `${SITE_URL}/recipes/${r.slug}.html`,
      priority: "0.8",
      changefreq: "monthly"
    }))
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
}

function buildRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

const { recipes, embeddedPhotos } = loadRecipesAndPhotos();
fs.mkdirSync("recipes", { recursive: true });

for (const recipe of recipes) {
  const filePath = path.join("recipes", `${recipe.slug}.html`);
  fs.writeFileSync(filePath, buildRecipePageHtml(recipe, recipes, embeddedPhotos), "utf8");
}

fs.writeFileSync(path.join("recipes", "index.html"), buildDirectoryHtml(recipes), "utf8");
fs.writeFileSync("sitemap.xml", buildSitemapXml(recipes), "utf8");
fs.writeFileSync("robots.txt", buildRobotsTxt(), "utf8");

console.log(`Generated ${recipes.length} static recipe pages, recipes/index.html, sitemap.xml, and robots.txt.`);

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

function writeIfChanged(filePath, content) {
  if (fs.existsSync(filePath) && fs.readFileSync(filePath, "utf8") === content) return;
  fs.writeFileSync(filePath, content, "utf8");
}

function loadRecipes() {
  const recipesCode = fs.readFileSync("recipes.js", "utf8");
  const ctx = {};
  vm.runInNewContext(recipesCode + "; this.RECIPES = RECIPES;", ctx);
  return ctx.RECIPES;
}

function buildRecipePageHtml(recipe) {
  const summary = recipe.summary || recipe.description || `${recipe.title} recipe from Saffron & Hearth.`;
  const prepMins = parseMinutes(recipe.prepTime);
  const cookMins = parseMinutes(recipe.cookTime);
  const totalMins = prepMins + cookMins;
  const baseServings = Number(recipe.baseServings ?? recipe.servings ?? 2);
  const rawImage = (recipe.image || "src/assets/images/hero_butter_chicken_karahi_1796803532073.jpg").replace(/^\//, "");
  const ogImageUrl = `${SITE_URL}/${rawImage}`;
  const pageUrl = `${SITE_URL}/recipes/${recipe.slug}.html`;

  const schemaObj = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    url: pageUrl,
    image: [ogImageUrl],
    author: { "@type": "Organization", name: "Saffron & Hearth Test Kitchen" },
    datePublished: TODAY,
    description: summary,
    prepTime: `PT${prepMins}M`,
    cookTime: `PT${cookMins}M`,
    totalTime: `PT${totalMins}M`,
    recipeYield: `${baseServings} servings`,
    recipeCategory: recipe.category,
    recipeCuisine: recipe.cuisine || "Modern Kitchen",
    nutrition: { "@type": "NutritionInformation", calories: `${recipe.calories} calories` },
    recipeIngredient: recipe.ingredients.map((i) => `${i.amount ?? i.qty ?? ""} ${i.unit || ""} ${i.item}`.trim()),
    recipeInstructions: recipe.steps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: `Step ${idx + 1}`,
      text: step
    }))
  };

  const jsonLd = JSON.stringify(schemaObj).replace(/<\//g, "<\\/");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="google-site-verification" content="zrIqn23mZKj9YG2aHui8Z1N_5IoJ_pTjkCPuTD2dj3M" />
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
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="recipe-page.css" />
    <script type="application/ld+json" id="recipe-jsonld">${jsonLd}</script>
  </head>
  <body>
    <div id="recipe-page-root">
      <main class="container">
        <h1>${escapeHtml(recipe.title)}</h1>
        <p>${escapeHtml(summary)}</p>
      </main>
    </div>
    <script>window.RECIPE_SLUG = ${JSON.stringify(recipe.slug)};</script>
    <script src="../recipes.js"></script>
    <script src="recipe-page.js"></script>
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

const recipes = loadRecipes();
fs.mkdirSync("recipes", { recursive: true });
for (const recipe of recipes) {
  writeIfChanged(path.join("recipes", `${recipe.slug}.html`), buildRecipePageHtml(recipe));
}
writeIfChanged(path.join("recipes", "index.html"), buildDirectoryHtml(recipes));
writeIfChanged("sitemap.xml", buildSitemapXml(recipes));
writeIfChanged("robots.txt", buildRobotsTxt());
console.log(`Synced ${recipes.length} compact static recipe pages, recipes/index.html, sitemap.xml, and robots.txt.`);

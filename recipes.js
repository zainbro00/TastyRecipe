/**
 * Saffron & Hearth — External Recipes Database (50 Kitchen-Tested Dishes)
 * Add new recipes by adding a comma after the last object and pasting new objects.
 *
 * Schema:
 * {
 *   id: number,
 *   slug: string,
 *   title: string,
 *   category: "Trending 2026" | "Quick 15-Min" | "Desi Classics" | "Street Food" | "Drinks & Desserts",
 *   categories?: string[], // optional extra category tabs
 *   featured?: boolean,
 *   prepTime: string,      // e.g. "10 min"
 *   cookTime: string,      // e.g. "20 min"
 *   servings: number,
 *   calories: number,
 *   image: string,         // e.g. "images/your-slug.webp" (empty string renders bespoke plate artwork)
 *   summary: string,       // 1 short sentence describing the dish
 *   ingredients: [
 *     { amount: number, unit: string, item: string }
 *   ],
 *   steps: string[],       // short, direct instructions with heat levels & times
 *   tips: string[]         // 2-3 short bullet points
 * }
 */

const RECIPES = [
  {
    id: 1,
    slug: "smoky-charcoal-butter-chicken-karahi",
    title: "Smoky Charcoal Butter Chicken Karahi",
    category: "Desi Classics",
    categories: ["Desi Classics", "Trending 2026"],
    featured: true,
    prepTime: "20 min",
    cookTime: "25 min",
    servings: 4,
    calories: 540,
    image: "/src/assets/images/hero_butter_chicken_karahi_1796803532073.jpg",
    summary:
      "Seared chicken thighs simmered in a blistered tomato-butter gravy and finished with live dhungar charcoal smoke.",
    ingredients: [
      { amount: 1.5, unit: "lb", item: "boneless skinless chicken thighs, cut into 1.5-inch pieces" },
      { amount: 3, unit: "tbsp", item: "unsalted cultured butter, divided" },
      { amount: 2, unit: "tbsp", item: "neutral cooking oil or ghee" },
      { amount: 5, unit: "medium", item: "ripe Roma tomatoes, halved" },
      { amount: 1.5, unit: "tbsp", item: "fresh ginger-garlic paste" },
      { amount: 1, unit: "tsp", item: "Kashmiri red chili powder" },
      { amount: 1, unit: "tsp", item: "freshly crushed coriander seeds" },
      { amount: 0.75, unit: "tsp", item: "roasted ground cumin" },
      { amount: 0.25, unit: "cup", item: "heavy cream" },
      { amount: 1, unit: "tbsp", item: "dried fenugreek leaves (kasuri methi), crushed" },
      { amount: 3, unit: "whole", item: "green finger chilies, slit lengthwise" }
    ],
    steps: [
      "Heat ghee and 1 tbsp butter in a heavy wok over high heat until shimmering. Sear chicken in a single layer for 4 minutes until browned.",
      "Stir in ginger-garlic paste for 60 seconds. Place halved tomatoes cut-side down over chicken, cover, and steam over medium heat for 5 minutes.",
      "Peel and discard tomato skins, then mash tomatoes into the pan. Add Kashmiri chili, crushed coriander, cumin, and 1 tsp salt.",
      "Cook uncovered over medium-high heat for 8–10 minutes, stirring until the gravy thickens and oil separates at the edges.",
      "Reduce heat to low. Swirl in remaining 2 tbsp butter, heavy cream, kasuri methi, and green chilies; simmer 2 minutes.",
      "Optional smoke: Set a small steel bowl in the center with 1 red-hot charcoal ember, drizzle 1/2 tsp ghee on top, and cover tightly for 90 seconds before serving."
    ],
    tips: [
      "Pat chicken dry before searing over high heat so it browns instead of steaming.",
      "Use ripe Roma tomatoes for natural sweetness without needing added sugar.",
      "Keep the charcoal smoke lid sealed no longer than 2 minutes to avoid bitterness."
    ]
  },
  {
    id: 2,
    slug: "crispy-chili-crisp-smash-parathas",
    title: "Crispy Chili-Crisp Smash Parathas with Jammy Egg",
    category: "Trending 2026",
    categories: ["Trending 2026", "Quick 15-Min", "Street Food"],
    featured: false,
    prepTime: "5 min",
    cookTime: "10 min",
    servings: 2,
    calories: 430,
    image: "/src/assets/images/recipe_chili_smash_paratha_1796803531928.jpg",
    summary:
      "Flaky layered parathas pan-crisped in chili oil with blistered scallions, toasted sesame, and a soft-set yolk.",
    ingredients: [
      { amount: 2, unit: "pieces", item: "layered lachha parathas (frozen or fresh)" },
      { amount: 2, unit: "tbsp", item: "crunchy chili crisp oil with sediment" },
      { amount: 2, unit: "large", item: "eggs" },
      { amount: 3, unit: "stalks", item: "green scallions, cut into 2-inch batons" },
      { amount: 1.5, unit: "tsp", item: "toasted white and black sesame seeds" },
      { amount: 0.5, unit: "tsp", item: "flaky sea salt" },
      { amount: 2, unit: "tbsp", item: "fresh cilantro leaves, chopped" }
    ],
    steps: [
      "Heat a cast-iron skillet over medium heat. Add 1 tbsp chili crisp oil and scatter half the scallions into the oil.",
      "Press one paratha firmly onto the scallions with a flat spatula; cook 2–3 minutes until crisp and golden underneath.",
      "Flip paratha, crack 1 egg in the center, and sprinkle with sesame seeds and flaky salt.",
      "Cover with a lid over medium-low heat for 90–120 seconds until the white sets and the yolk stays jammy. Repeat for the second paratha."
    ],
    tips: [
      "Cook frozen parathas straight from the freezer so the dough layers stay distinct and flaky.",
      "Keep heat at medium so dried chili flakes toast without scorching."
    ]
  },
  {
    id: 3,
    slug: "15-minute-garlic-chili-oil-hand-cut-noodles",
    title: "15-Minute Garlic Chili Oil Hand-Cut Noodles",
    category: "Quick 15-Min",
    categories: ["Quick 15-Min", "Trending 2026"],
    featured: false,
    prepTime: "5 min",
    cookTime: "10 min",
    servings: 2,
    calories: 465,
    image: "/src/assets/images/recipe_garlic_chili_noodles_1796803532054.jpg",
    summary:
      "Chewy wide wheat noodles tossed in a sizzling pour-over of garlic chili oil, black vinegar, and crisp shallots.",
    ingredients: [
      { amount: 8, unit: "oz", item: "wide knife-cut or fresh wheat noodles" },
      { amount: 4, unit: "cloves", item: "garlic, finely minced" },
      { amount: 1, unit: "tbsp", item: "crushed red chili flakes or gochugaru" },
      { amount: 1.5, unit: "tbsp", item: "light soy sauce" },
      { amount: 1, unit: "tbsp", item: "Chinkiang black vinegar" },
      { amount: 3, unit: "tbsp", item: "neutral high-heat oil" },
      { amount: 1, unit: "tsp", item: "toasted sesame oil" },
      { amount: 2, unit: "tbsp", item: "crispy fried shallots" },
      { amount: 2, unit: "stalks", item: "scallions, thinly sliced" }
    ],
    steps: [
      "Boil noodles in salted water over high heat until al dente (about 4–6 minutes). Reserve 2 tbsp noodle water, then drain.",
      "Mound minced garlic, chili flakes, and half the scallions in two heatproof ceramic bowls; add soy sauce, black vinegar, and sesame oil.",
      "Heat neutral oil in a small pan over medium-high heat for 2 minutes until a light wisp of smoke appears (375°F / 190°C).",
      "Pour hot oil directly over the garlic and chili mound to sizzle and bloom the aromatics.",
      "Toss hot noodles and reserved starchy water in the bowls until glossy, then top with crispy shallots and remaining scallions."
    ],
    tips: [
      "Use sturdy ceramic or stainless bowls for the hot oil pour-over—never thin glass.",
      "A splash of starchy noodle water emulsifies the sauce so it clings evenly to every noodle."
    ]
  },
  {
    id: 4,
    slug: "karachi-bun-kebab-green-tamarind-chutney",
    title: "Karachi Bun Kebab with Green Tamarind Chutney",
    category: "Street Food",
    categories: ["Street Food", "Desi Classics"],
    featured: false,
    prepTime: "20 min",
    cookTime: "20 min",
    servings: 4,
    calories: 495,
    image: "/src/assets/images/recipe_karachi_bun_kebab_plate_1796804159824.jpg",
    summary:
      "Spiced chana dal and beef shami patties dipped in frothy egg, griddled crisp, and layered on toasted buns with mint chutney.",
    ingredients: [
      { amount: 0.75, unit: "lb", item: "lean ground beef" },
      { amount: 0.5, unit: "cup", item: "chana dal (split chickpeas), soaked 1 hour and drained" },
      { amount: 1, unit: "tsp", item: "whole cumin seeds" },
      { amount: 1, unit: "tsp", item: "crushed red chili flakes" },
      { amount: 0.5, unit: "tsp", item: "garam masala" },
      { amount: 2, unit: "large", item: "eggs, whisked until frothy" },
      { amount: 4, unit: "whole", item: "soft sesame burger buns, halved" },
      { amount: 0.5, unit: "cup", item: "green mint-cilantro chutney" },
      { amount: 2, unit: "tbsp", item: "sweet-tangy tamarind glaze" },
      { amount: 1, unit: "small", item: "red onion, thinly sliced into rings" }
    ],
    steps: [
      "Simmer beef, soaked chana dal, cumin, chili flakes, 1 tsp salt, and 1 cup water in a covered pot over medium-low heat for 18 minutes until dal is tender and dry.",
      "Pulse the warm mixture in a food processor with garam masala until cohesive, then shape into 4 flat 1/2-inch patties.",
      "Heat 2 tbsp oil on a flat skillet over medium heat. Dip each patty into frothy egg and fry 3 minutes per side until golden and lacy.",
      "Toast cut sides of buns in the spiced skillet oil for 45 seconds.",
      "Layer toasted buns with green mint chutney, egg-crusted kebab, tamarind glaze, and crisp red onion rings."
    ],
    tips: [
      "Cook off all excess water from the dal-beef mixture before blending so the patties hold together on the skillet.",
      "Toasting the buns keeps the chutney from soaking through."
    ]
  },
  {
    id: 5,
    slug: "lahori-chargha-spiced-crispy-chicken-skewers",
    title: "Lahori Chargha-Spiced Crispy Chicken Skewers",
    category: "Desi Classics",
    categories: ["Desi Classics", "Street Food", "Trending 2026"],
    featured: false,
    prepTime: "15 min",
    cookTime: "18 min",
    servings: 4,
    calories: 380,
    image: "/src/assets/images/recipe_lahori_chicken_skewers_1796803532403.jpg",
    summary:
      "Tangy yogurt-marinated chicken skewers crusted in roasted cumin, amchoor, and chaat masala, charred crisp with lemon.",
    ingredients: [
      { amount: 1.5, unit: "lb", item: "boneless chicken thighs, cut into 2-inch chunks" },
      { amount: 0.33, unit: "cup", item: "thick strained Greek yogurt" },
      { amount: 1.5, unit: "tbsp", item: "fresh lemon juice" },
      { amount: 1, unit: "tbsp", item: "ginger-garlic paste" },
      { amount: 1.5, unit: "tsp", item: "chaat masala, divided" },
      { amount: 1, unit: "tsp", item: "ground cumin" },
      { amount: 0.75, unit: "tsp", item: "Kashmiri chili powder" },
      { amount: 0.5, unit: "tsp", item: "dried mango powder (amchoor)" },
      { amount: 1, unit: "tbsp", item: "mustard oil or melted ghee" }
    ],
    steps: [
      "Whisk yogurt, lemon juice, ginger-garlic paste, 1 tsp chaat masala, cumin, Kashmiri chili, amchoor, oil, and 1 tsp salt in a bowl.",
      "Coat chicken chunks evenly and marinate 15 minutes at room temperature (or up to 4 hours chilled).",
      "Thread chicken onto skewers and grill over high heat—or air-fry at 400°F (205°C)—for 14–18 minutes, turning halfway until charred.",
      "Dust with remaining 1/2 tsp chaat masala and serve hot with charred lemon halves and pickled red onions."
    ],
    tips: [
      "Use thick strained Greek yogurt so the spice marinade clings instead of dripping off.",
      "Do not overcrowd skewers in the air fryer; leave space for hot air circulation."
    ]
  },
  {
    id: 6,
    slug: "saffron-pistachio-mango-lassi-float",
    title: "Saffron Pistachio Mango Lassi Float",
    category: "Drinks & Desserts",
    categories: ["Drinks & Desserts", "Quick 15-Min", "Trending 2026"],
    featured: false,
    prepTime: "10 min",
    cookTime: "0 min",
    servings: 2,
    calories: 290,
    image: "/src/assets/images/recipe_saffron_mango_lassi_1796803533399.jpg",
    summary:
      "Velvety Alphonso mango and yogurt blended with saffron milk and cardamom, topped with cream, pistachios, and rose petals.",
    ingredients: [
      { amount: 1.5, unit: "cups", item: "chilled Alphonso mango pulp" },
      { amount: 1, unit: "cup", item: "cold whole-milk plain yogurt" },
      { amount: 0.25, unit: "cup", item: "chilled milk" },
      { amount: 1, unit: "pinch", item: "saffron threads, steeped in 1 tbsp warm milk" },
      { amount: 0.25, unit: "tsp", item: "freshly ground green cardamom" },
      { amount: 1.5, unit: "tbsp", item: "raw honey or cane sugar" },
      { amount: 2, unit: "scoops", item: "vanilla or malai ice cream" },
      { amount: 1.5, unit: "tbsp", item: "roasted pistachios, finely chopped" }
    ],
    steps: [
      "Steep saffron threads in 1 tbsp warm milk for 5 minutes until vibrant amber.",
      "Add mango pulp, cold yogurt, chilled milk, saffron milk, cardamom, honey, and 4 ice cubes to a blender.",
      "Blend on high speed for 35–45 seconds until smooth and lightly frothy.",
      "Pour into chilled glasses, float a scoop of ice cream on top, and garnish with chopped pistachios and dried rose petals."
    ],
    tips: [
      "Steeping saffron in warm milk unlocks far brighter color and aroma than adding dry threads straight to cold yogurt.",
      "Use chilled mango pulp so the lassi stays thick without needing excessive ice."
    ]
  },
  {
    id: 7,
    slug: "cranberry-rosemary-baked-feta-rigatoni",
    title: "Cranberry-Rosemary Baked Feta Rigatoni",
    category: "Trending 2026",
    categories: ["Trending 2026"],
    featured: false,
    prepTime: "10 min",
    cookTime: "30 min",
    servings: 4,
    calories: 510,
    image: "/src/assets/images/recipe_cranberry_feta_rigatoni_1796804160552.jpg",
    summary:
      "Winter 2026 baked feta pasta roasted with blistered cranberries, rosemary, garlic, and honey, tossed with hot rigatoni.",
    ingredients: [
      { amount: 12, unit: "oz", item: "bronze-die rigatoni pasta" },
      { amount: 8, unit: "oz", item: "solid block Greek sheep-milk feta" },
      { amount: 1.5, unit: "cups", item: "fresh or frozen whole cranberries" },
      { amount: 4, unit: "cloves", item: "garlic, smashed" },
      { amount: 0.25, unit: "cup", item: "extra-virgin olive oil" },
      { amount: 1.5, unit: "tbsp", item: "wildflower honey" },
      { amount: 2, unit: "sprigs", item: "fresh rosemary, chopped" },
      { amount: 0.5, unit: "tsp", item: "crushed red pepper flakes" },
      { amount: 0.33, unit: "cup", item: "reserved starchy pasta water" }
    ],
    steps: [
      "Preheat oven to 400°F (205°C). Place feta block in the center of a ceramic baking dish surrounded by cranberries, garlic, rosemary, and chili flakes.",
      "Drizzle olive oil and honey over everything and bake uncovered for 28–30 minutes until cranberries burst and feta edges brown.",
      "Boil rigatoni in salted water over high heat until al dente; reserve 1/3 cup pasta water before draining.",
      "Mash hot cranberries, garlic, and melted feta together in the dish, then fold in rigatoni and pasta water until glossy."
    ],
    tips: [
      "Always use a solid block of sheep-milk feta—pre-crumbled feta contains starches that prevent creamy melting.",
      "Splash in reserved pasta water gradually until the sauce coats every tube."
    ]
  },
  {
    id: 8,
    slug: "toasted-hojicha-brown-sugar-oat-latte",
    title: "Toasted Hojicha Brown Sugar Oat Latte",
    category: "Drinks & Desserts",
    categories: ["Drinks & Desserts", "Quick 15-Min", "Trending 2026"],
    featured: false,
    prepTime: "5 min",
    cookTime: "5 min",
    servings: 2,
    calories: 195,
    image: "/src/assets/images/recipe_hojicha_oat_latte_1796804161246.jpg",
    summary:
      "Smoky roasted Japanese hojicha tea whisked with dark brown sugar and steamed oat milk, finished with salted vanilla foam.",
    ingredients: [
      { amount: 3, unit: "tsp", item: "finely milled hojicha roasted green tea powder" },
      { amount: 0.5, unit: "cup", item: "hot water (175°F / 80°C)" },
      { amount: 2, unit: "tbsp", item: "dark muscovado or brown sugar" },
      { amount: 1.5, unit: "cups", item: "barista oat milk" },
      { amount: 0.25, unit: "cup", item: "cold whipping cream" },
      { amount: 0.5, unit: "tsp", item: "pure vanilla extract" },
      { amount: 1, unit: "pinch", item: "flaky sea salt" }
    ],
    steps: [
      "Whisk hojicha powder, hot water, and brown sugar in a small bowl for 20 seconds until completely dissolved and frothy.",
      "Froth cold whipping cream, vanilla, and flaky salt in a separate cup for 20 seconds until thick yet pourable.",
      "Warm barista oat milk in a saucepan over medium-low heat for 3 minutes until steaming (do not boil).",
      "Pour hojicha concentrate into two mugs, add steamed oat milk, spoon salted foam on top, and dust lightly with extra hojicha."
    ],
    tips: [
      "Sift hojicha powder before whisking to guarantee a silky, lump-free tea base.",
      "Keep oat milk below a simmer so it stays naturally sweet and creamy."
    ]
  },
  {
    id: 9,
    slug: "pistachio-kunafa-crack-shell-tiramisu",
    title: "Pistachio Kunafa Crack-Shell Chocolate Tiramisu",
    category: "Drinks & Desserts",
    categories: ["Drinks & Desserts", "Trending 2026"],
    featured: false,
    prepTime: "25 min",
    cookTime: "10 min",
    servings: 6,
    calories: 470,
    image: "/src/assets/images/recipe_pistachio_kunafa_tiramisu_1796804161500.jpg",
    summary:
      "Espresso ladyfingers layered with mascarpone, butter-toasted kataifi pistachio crunch, and a snappy dark chocolate shell.",
    ingredients: [
      { amount: 4, unit: "oz", item: "shredded kataifi pastry dough, finely chopped" },
      { amount: 2, unit: "tbsp", item: "unsalted butter" },
      { amount: 0.5, unit: "cup", item: "sweetened pistachio cream spread" },
      { amount: 16, unit: "oz", item: "chilled mascarpone cheese" },
      { amount: 1, unit: "cup", item: "cold heavy whipping cream" },
      { amount: 0.33, unit: "cup", item: "powdered sugar" },
      { amount: 1, unit: "cup", item: "brewed espresso, cooled" },
      { amount: 20, unit: "pieces", item: "savoiardi ladyfingers" },
      { amount: 5, unit: "oz", item: "70% dark chocolate, finely chopped" },
      { amount: 1, unit: "tbsp", item: "refined coconut oil" },
      { amount: 3, unit: "tbsp", item: "roasted green pistachios, crushed" }
    ],
    steps: [
      "Melt butter in a skillet over medium-low heat. Toast chopped kataifi for 6–8 minutes, stirring constantly until deep golden; stir in pistachio cream off heat.",
      "Whip heavy cream and powdered sugar to soft peaks, then fold gently into chilled mascarpone.",
      "Dip ladyfingers into cooled espresso for 1 second per side and layer in a shallow dish. Top with half the mascarpone and all the pistachio kataifi crunch.",
      "Add a second layer of dipped ladyfingers and remaining mascarpone, smooth flat, and chill 1 hour.",
      "Melt dark chocolate with coconut oil until smooth, pour thinly over the chilled top, scatter crushed pistachios, and chill 20 minutes until crisp to crack."
    ],
    tips: [
      "Dip ladyfingers briefly for 1 second only so the base holds structure without turning soggy.",
      "Let melted chocolate cool slightly before pouring so it sets into a crisp shell without melting the cream."
    ]
  },
  {
    id: 10,
    slug: "hyderabadi-dum-chicken-biryani",
    title: "Hyderabadi Dum Chicken Biryani",
    category: "Desi Classics",
    categories: ["Desi Classics", "Trending 2026"],
    featured: false,
    prepTime: "30 min",
    cookTime: "45 min",
    servings: 6,
    calories: 590,
    image: "/src/assets/images/recipe_hyderabadi_biryani_pot_1796805006941.jpg",
    summary:
      "Fragrant aged basmati rice layered over spiced yogurt-marinated chicken, crispy fried onions, mint, and warm saffron milk.",
    ingredients: [
      { amount: 2, unit: "lb", item: "bone-in chicken thighs and drumsticks" },
      { amount: 2.5, unit: "cups", item: "aged basmati rice, soaked 30 minutes and drained" },
      { amount: 1, unit: "cup", item: "thick plain yogurt" },
      { amount: 1, unit: "cup", item: "crispy fried shallots or onions, divided" },
      { amount: 2, unit: "tbsp", item: "ginger-garlic paste" },
      { amount: 1.5, unit: "tsp", item: "garam masala" },
      { amount: 1, unit: "tsp", item: "Kashmiri red chili powder" },
      { amount: 0.5, unit: "cup", item: "fresh mint and cilantro leaves, chopped" },
      { amount: 3, unit: "tbsp", item: "ghee" },
      { amount: 0.25, unit: "cup", item: "warm milk steeped with 1 pinch saffron" }
    ],
    steps: [
      "Marinate chicken with yogurt, ginger-garlic paste, half the fried onions, garam masala, chili powder, half the herbs, and 1.5 tsp salt for 30 minutes.",
      "Boil soaked basmati rice in salted water with 2 bay leaves and 4 cardamom pods over high heat for 5 minutes until 75% cooked, then drain.",
      "Arrange marinated chicken in a heavy Dutch oven over medium heat for 6 minutes until bubbling. Layer parboiled rice on top.",
      "Drizzle saffron milk and melted ghee over the rice, scatter remaining fried onions and herbs, seal tightly with foil and lid.",
      "Cook on medium-high for 4 minutes, then reduce to lowest heat over a diffuser/tawa for 25 minutes; rest 10 minutes before fluffing."
    ],
    tips: [
      "Drain parboiled rice when grains still have a firm chalky center so they finish steaming without breaking.",
      "Rest the sealed pot 10 minutes off heat so steam redistributes evenly."
    ]
  },
  {
    id: 11,
    slug: "crispy-punjabi-samosa-chaat",
    title: "Crispy Punjabi Samosa Chaat",
    category: "Street Food",
    categories: ["Street Food", "Desi Classics"],
    featured: false,
    prepTime: "15 min",
    cookTime: "10 min",
    servings: 4,
    calories: 440,
    image: "/src/assets/images/recipe_crispy_samosa_chaat_1796805007491.jpg",
    summary:
      "Crushed flaky potato samosas smothered in warm spiced chickpeas, cool yogurt, mint chutney, tamarind glaze, and crunchy sev.",
    ingredients: [
      { amount: 4, unit: "pieces", item: "hot crispy Punjabi potato samosas" },
      { amount: 1.5, unit: "cups", item: "cooked spiced chickpeas (chole), warmed" },
      { amount: 0.75, unit: "cup", item: "whisked cold plain yogurt with a pinch of sugar" },
      { amount: 0.33, unit: "cup", item: "green mint-cilantro chutney" },
      { amount: 0.33, unit: "cup", item: "sweet tamarind-date chutney" },
      { amount: 0.5, unit: "cup", item: "crunchy fine chickpea sev" },
      { amount: 0.33, unit: "cup", item: "pomegranate arils" },
      { amount: 0.25, unit: "cup", item: "finely diced red onion" },
      { amount: 1, unit: "tsp", item: "chaat masala" }
    ],
    steps: [
      "Warm samosas in a 400°F (205°C) air fryer or oven for 5–6 minutes until pastry edges are ultra-crisp.",
      "Gently crush 1–2 hot samosas onto each shallow ceramic plate without flattening them into mush.",
      "Spoon warm spiced chickpeas evenly over the crushed pastry.",
      "Drizzle generously with whisked yogurt, green mint chutney, and sweet tamarind chutney.",
      "Top immediately with diced red onion, chaat masala, pomegranate arils, and crispy sev before serving."
    ],
    tips: [
      "Whisk yogurt with 1/2 tsp sugar and a pinch of salt for smooth, pourable restaurant-style crema.",
      "Assemble right before eating so the samosa crust stays crunchy against the chutneys."
    ]
  },
  {
    id: 12,
    slug: "charred-garlic-butter-paneer-masala",
    title: "Charred Garlic Butter Paneer Masala",
    category: "Desi Classics",
    categories: ["Desi Classics", "Trending 2026"],
    featured: false,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: 4,
    calories: 485,
    image: "/src/assets/images/recipe_garlic_butter_paneer_masala_1796805007192.jpg",
    summary:
      "Golden pan-seared paneer cubes folded into a velvety tomato-cashew butter gravy perfumed with roasted garlic and fenugreek.",
    ingredients: [
      { amount: 14, unit: "oz", item: "firm paneer, cut into 1-inch cubes" },
      { amount: 3, unit: "tbsp", item: "unsalted butter, divided" },
      { amount: 1, unit: "tbsp", item: "neutral cooking oil" },
      { amount: 4, unit: "cloves", item: "garlic, finely minced" },
      { amount: 1.5, unit: "cups", item: "smooth crushed tomato puree (passata)" },
      { amount: 2, unit: "tbsp", item: "raw cashews, soaked 15 min and blended smooth with 3 tbsp water" },
      { amount: 1, unit: "tsp", item: "Kashmiri red chili powder" },
      { amount: 0.5, unit: "tsp", item: "garam masala" },
      { amount: 1, unit: "tbsp", item: "dried kasuri methi leaves" },
      { amount: 2, unit: "tbsp", item: "heavy cream" }
    ],
    steps: [
      "Heat oil and 1 tbsp butter in a wide skillet over medium-high heat. Sear paneer cubes 2 minutes per side until blistered golden; transfer to a plate.",
      "Reduce heat to medium, melt remaining 2 tbsp butter, and saute minced garlic for 45 seconds until fragrant.",
      "Pour in tomato puree, Kashmiri chili, and 1 tsp salt; simmer uncovered for 8 minutes until thick and glossy.",
      "Stir in cashew cream, garam masala, and 1/4 cup water; simmer 3 minutes over low heat.",
      "Fold in charred paneer cubes, crushed kasuri methi, and heavy cream for 2 minutes before serving."
    ],
    tips: [
      "Soak store-bought paneer cubes in warm salted water for 10 minutes before searing for pillow-soft texture.",
      "Blending soaked cashews replaces heavy cream richness with natural nutty body."
    ]
  },
  {
    id: 13,
    slug: "spiced-karak-masala-chai",
    title: "Spiced Karak Masala Chai",
    category: "Drinks & Desserts",
    categories: ["Drinks & Desserts", "Quick 15-Min", "Desi Classics"],
    featured: false,
    prepTime: "3 min",
    cookTime: "8 min",
    servings: 2,
    calories: 140,
    image: "/src/assets/images/recipe_masala_chai_cardamom_1796805008030.jpg",
    summary:
      "Strong Assam black tea simmered with crushed green cardamom, fresh ginger, cinnamon, and whole milk until velvety.",
    ingredients: [
      { amount: 1.25, unit: "cups", item: "cold water" },
      { amount: 1.25, unit: "cups", item: "whole milk (or oat barista blend)" },
      { amount: 3, unit: "tsp", item: "loose Assam CTC black tea leaves" },
      { amount: 4, unit: "pods", item: "green cardamom, lightly cracked" },
      { amount: 0.5, unit: "inch", item: "fresh ginger, smashed" },
      { amount: 1, unit: "small", item: "cinnamon stick" },
      { amount: 2, unit: "tsp", item: "raw cane sugar or jaggery" }
    ],
    steps: [
      "Bring water, cracked cardamom, smashed ginger, and cinnamon stick to a boil in a saucepan over high heat; simmer 2 minutes to infuse.",
      "Add Assam tea leaves and boil 1 minute until dark amber.",
      "Pour in whole milk and sugar, bring to a rolling boil over medium-high heat, then drop to medium-low for 3 minutes, ladling high to aerate.",
      "Strain through a fine mesh sieve into warmed clay or ceramic cups and serve steaming hot."
    ],
    tips: [
      "Simmering spices in plain water first extracts bold aromatics before milk proteins coat the leaves.",
      "Aerating the simmering tea with a ladle builds creamy cafe-style microfoam."
    ]
  },
  {
    id: 14,
    slug: "crispy-tandoori-masala-loaded-fries",
    title: "Crispy Tandoori Masala Loaded Fries",
    category: "Street Food",
    categories: ["Street Food", "Trending 2026"],
    featured: false,
    prepTime: "10 min",
    cookTime: "20 min",
    servings: 4,
    calories: 460,
    image: "/src/assets/images/recipe_loaded_tandoori_fries_1796805008538.jpg",
    summary:
      "Crisp spiced potato fries tossed in smoky tandoori masala and finished with garlic yogurt crema, tamarind drizzle, and jalapenos.",
    ingredients: [
      { amount: 1.5, unit: "lb", item: "frozen crispy shoestring or thick-cut fries" },
      { amount: 1.5, unit: "tsp", item: "tandoori masala spice blend" },
      { amount: 0.5, unit: "tsp", item: "chaat masala" },
      { amount: 0.5, unit: "cup", item: "thick Greek yogurt" },
      { amount: 1, unit: "clove", item: "garlic, finely grated" },
      { amount: 2, unit: "tbsp", item: "sweet tamarind chutney" },
      { amount: 0.25, unit: "cup", item: "finely diced red onion" },
      { amount: 2, unit: "tbsp", item: "pickled jalapeno slices" },
      { amount: 2, unit: "tbsp", item: "fresh cilantro leaves" }
    ],
    steps: [
      "Bake or air-fry fries at 425°F (220°C) for 18–20 minutes, shaking halfway, until deeply crisp and golden.",
      "Meanwhile, whisk Greek yogurt, grated garlic, 1 tbsp water, and a pinch of salt into a pourable garlic sauce.",
      "Transfer hot fries to a mixing bowl and immediately toss with tandoori masala and chaat masala.",
      "Pile onto a serving platter, drizzle with garlic yogurt sauce and tamarind chutney, and finish with red onion, jalapenos, and cilantro."
    ],
    tips: [
      "Season fries the exact second they leave the air fryer or oven so residual oil helps spices adhere.",
      "Serve sauces drizzled lightly rather than pooled so fries stay crisp to the last bite."
    ]
  },
  {
    id: 15,
    slug: "warm-gulab-jamun-cardamom-cheesecake-tart",
    title: "Warm Gulab Jamun Cardamom Cheesecake Tart",
    category: "Drinks & Desserts",
    categories: ["Drinks & Desserts", "Trending 2026"],
    featured: false,
    prepTime: "20 min",
    cookTime: "35 min",
    servings: 8,
    calories: 420,
    image: "/src/assets/images/recipe_gulab_jamun_pistachio_tart_1796805009422.jpg",
    summary:
      "Spiced biscuit crust filled with silky cardamom cheesecake and crowned with syrup-glazed gulab jamun, pistachios, and rose petals.",
    ingredients: [
      { amount: 1.5, unit: "cups", item: "crushed digestive or graham biscuit crumbs" },
      { amount: 5, unit: "tbsp", item: "melted unsalted butter" },
      { amount: 16, unit: "oz", item: "cream cheese, softened" },
      { amount: 0.5, unit: "cup", item: "granulated sugar" },
      { amount: 2, unit: "large", item: "eggs, room temperature" },
      { amount: 0.5, unit: "tsp", item: "freshly ground green cardamom" },
      { amount: 8, unit: "pieces", item: "syrup-soaked gulab jamun, halved" },
      { amount: 2, unit: "tbsp", item: "chopped green pistachios and dried rose petals" }
    ],
    steps: [
      "Preheat oven to 325°F (165°C). Mix biscuit crumbs with melted butter and press firmly into a 9-inch fluted tart pan; bake 8 minutes.",
      "Beat softened cream cheese and sugar on low speed until smooth. Mix in eggs one at a time, then fold in ground cardamom.",
      "Pour filling into crust and bake 25–28 minutes until edges are set and center wobbles slightly. Cool 1 hour, then chill 2 hours.",
      "Arrange halved gulab jamun on top, brush lightly with warm syrup, and scatter pistachios and rose petals."
    ],
    tips: [
      "Mix cheesecake batter on low speed to avoid trapping air bubbles that cause cracks.",
      "Drain excess syrup from gulab jamun halves before arranging so the tart slices cleanly."
    ]
  },
  {
    id: 16,
    slug: "slow-simmered-beef-nihari",
    title: "Slow-Simmered Beef Nihari with Ginger & Lemon",
    category: "Desi Classics",
    categories: ["Desi Classics"],
    featured: false,
    prepTime: "20 min",
    cookTime: "120 min",
    servings: 6,
    calories: 560,
    image: "/src/assets/images/recipe_beef_nihari_ginger_1796805447979.jpg",
    summary:
      "Melt-in-your-mouth beef shank simmered in toasted fennel, dry ginger, and garam masala gravy thickened with roasted wheat flour.",
    ingredients: [
      { amount: 2.5, unit: "lb", item: "bone-in beef shank or chuck stew meat" },
      { amount: 0.33, unit: "cup", item: "ghee or neutral oil" },
      { amount: 1, unit: "large", item: "yellow onion, thinly sliced" },
      { amount: 2, unit: "tbsp", item: "ginger-garlic paste" },
      { amount: 3, unit: "tbsp", item: "nihari masala (fennel, dry ginger, star anise, long pepper)" },
      { amount: 3, unit: "tbsp", item: "whole wheat flour (atta), toasted dry until nutty" },
      { amount: 5, unit: "cups", item: "warm beef stock or water" },
      { amount: 2, unit: "tbsp", item: "julienned fresh ginger and sliced green chilies" }
    ],
    steps: [
      "Heat ghee in a heavy Dutch oven over medium-high heat. Fry sliced onions 8 minutes until golden brown, then sear beef and ginger-garlic paste for 5 minutes.",
      "Stir in nihari masala and 1.5 tsp salt for 1 minute. Add stock, bring to a boil, then cover and simmer over low heat for 90 minutes until beef shreds easily.",
      "Whisk toasted atta with 1/2 cup cool water until smooth, then pour slowly into the simmering pot while stirring.",
      "Simmer uncovered over low heat 12 minutes until glossy and velvety. Serve garnished with julienned ginger, green chilies, cilantro, and lemon wedges."
    ],
    tips: [
      "Toasting wheat flour in a dry skillet for 3 minutes removes raw dough taste and adds rich roasted depth.",
      "Bone-in beef shank naturally releases marrow collagen that makes the gravy silky."
    ]
  },
  {
    id: 17,
    slug: "creamy-black-dal-makhani",
    title: "Creamy Black Dal Makhani",
    category: "Desi Classics",
    categories: ["Desi Classics"],
    featured: false,
    prepTime: "15 min",
    cookTime: "45 min",
    servings: 4,
    calories: 410,
    image: "/src/assets/images/recipe_black_dal_makhani_1796805450071.jpg",
    summary:
      "Whole black urad lentils slow-cooked with Kashmiri chili, ginger, tomato puree, cultured butter, and cream.",
    ingredients: [
      { amount: 1, unit: "cup", item: "whole black urad dal, soaked overnight and drained" },
      { amount: 3, unit: "tbsp", item: "unsalted butter, divided" },
      { amount: 1, unit: "tbsp", item: "ginger-garlic paste" },
      { amount: 1, unit: "cup", item: "smooth tomato puree" },
      { amount: 1, unit: "tsp", item: "Kashmiri red chili powder" },
      { amount: 0.5, unit: "tsp", item: "garam masala" },
      { amount: 0.25, unit: "cup", item: "heavy cream" },
      { amount: 1, unit: "tbsp", item: "dried kasuri methi, crushed" }
    ],
    steps: [
      "Simmer soaked black lentils with 4 cups water and 1 tsp salt in a pressure cooker for 20 minutes (or pot for 60 minutes) until completely creamy when mashed.",
      "Melt 2 tbsp butter in a saucepan over medium heat; saute ginger-garlic paste 60 seconds, then add tomato puree and Kashmiri chili.",
      "Cook tomato mixture 6 minutes until darkened, then stir in cooked lentils and mash slightly with the back of a spoon.",
      "Simmer over low heat for 15 minutes, then swirl in remaining 1 tbsp butter, heavy cream, garam masala, and kasuri methi."
    ],
    tips: [
      "Rub soaked black lentils between your fingers and rinse well until water runs clear for a bright ruby-brown gravy.",
      "Mashing roughly 20% of the lentils thickens the dal naturally."
    ]
  },
  {
    id: 18,
    slug: "peshawari-charsi-mutton-karahi",
    title: "Peshawari Charsi Mutton Karahi",
    category: "Desi Classics",
    categories: ["Desi Classics"],
    featured: false,
    prepTime: "10 min",
    cookTime: "45 min",
    servings: 4,
    calories: 575,
    image: "/src/assets/images/hero_butter_chicken_karahi_1796803532073.jpg",
    summary:
      "Minimalist Pakistani frontier karahi made with tender lamb or mutton, sweet Roma tomatoes, ginger, black pepper, and green chilies.",
    ingredients: [
      { amount: 1.5, unit: "lb", item: "bone-in goat or lamb shoulder, cut into bite-size pieces" },
      { amount: 0.25, unit: "cup", item: "ghee or neutral oil" },
      { amount: 6, unit: "medium", item: "ripe Roma tomatoes, halved" },
      { amount: 1, unit: "tbsp", item: "freshly minced garlic" },
      { amount: 1.5, unit: "tsp", item: "freshly cracked black pepper" },
      { amount: 1, unit: "tsp", item: "kosher salt" },
      { amount: 4, unit: "whole", item: "serrano or green finger chilies, slit" },
      { amount: 2, unit: "tbsp", item: "julienned fresh ginger" }
    ],
    steps: [
      "Sear mutton pieces with salt and ghee in a heavy wok over medium-high heat for 8 minutes until browned.",
      "Add 1/2 cup water and minced garlic, cover, and braise over low heat for 25 minutes until meat is tender.",
      "Lay halved tomatoes cut-side down over the meat, cover 5 minutes, peel skins, and mash tomatoes into the juices.",
      "Increase heat to high and cook 8 minutes until oil separates; toss with cracked black pepper, green chilies, and fresh ginger."
    ],
    tips: [
      "Authentic Charsi karahi skips onions and heavy spice mixes—rely on ripe tomatoes and generous black pepper.",
      "Always crack black pepper fresh right at the end for sharp aroma."
    ]
  },
  {
    id: 19,
    slug: "smoky-aloo-gobhi-toasted-cumin",
    title: "Smoky Aloo Gobhi with Toasted Cumin & Amchoor",
    category: "Desi Classics",
    categories: ["Desi Classics"],
    featured: false,
    prepTime: "15 min",
    cookTime: "22 min",
    servings: 4,
    calories: 270,
    image: "/src/assets/images/recipe_garlic_butter_paneer_masala_1796805007192.jpg",
    summary:
      "Crisp roasted cauliflower florets and golden potato cubes tossed in cumin, turmeric, ginger, and tangy dried mango powder.",
    ingredients: [
      { amount: 1, unit: "medium", item: "head cauliflower, cut into bite-size florets" },
      { amount: 2, unit: "medium", item: "Yukon gold potatoes, cut into 3/4-inch cubes" },
      { amount: 3, unit: "tbsp", item: "mustard or neutral oil" },
      { amount: 1, unit: "tsp", item: "whole cumin seeds" },
      { amount: 0.5, unit: "tsp", item: "ground turmeric" },
      { amount: 1, unit: "tsp", item: "ground coriander" },
      { amount: 0.75, unit: "tsp", item: "amchoor (dried mango powder)" },
      { amount: 1, unit: "tbsp", item: "julienned ginger and fresh cilantro" }
    ],
    steps: [
      "Heat oil in a wide skillet over medium-high heat until shimmering. Add cumin seeds for 15 seconds until crackling.",
      "Add potato cubes and 1/2 tsp salt; saute uncovered 7 minutes until edges begin to brown.",
      "Stir in cauliflower florets, turmeric, coriander, and 1/2 tsp salt. Cook uncovered 6 minutes, then cover on medium-low for 6 minutes until tender.",
      "Uncover, raise heat to medium-high for 2 minutes to crisp edges, and finish with amchoor, ginger, and cilantro."
    ],
    tips: [
      "Keep the pan uncovered at the beginning and end so cauliflower stays nutty and blistered rather than soggy.",
      "Dry-tossed florets absorb spices best without adding extra water."
    ]
  },
  {
    id: 20,
    slug: "kashmiri-rogan-josh-lamb-curry",
    title: "Kashmiri Rogan Josh Lamb Curry",
    category: "Desi Classics",
    categories: ["Desi Classics"],
    featured: false,
    prepTime: "15 min",
    cookTime: "75 min",
    servings: 4,
    calories: 520,
    image: "/src/assets/images/recipe_beef_nihari_ginger_1796805447979.jpg",
    summary:
      "Aromatic braised lamb in a deep crimson Kashmiri chili, fennel, cardamom, and yogurt gravy infused with saffron.",
    ingredients: [
      { amount: 1.5, unit: "lb", item: "boneless lamb shoulder, cut into 1.5-inch cubes" },
      { amount: 3, unit: "tbsp", item: "ghee or mustard oil" },
      { amount: 4, unit: "pods", item: "green cardamom and 1 black cardamom" },
      { amount: 2, unit: "tbsp", item: "Kashmiri red chili powder" },
      { amount: 1, unit: "tsp", item: "ground fennel seed" },
      { amount: 0.5, unit: "tsp", item: "ground dry ginger" },
      { amount: 0.5, unit: "cup", item: "whisked plain whole-milk yogurt" },
      { amount: 1.5, unit: "cups", item: "warm water with 1 pinch saffron" }
    ],
    steps: [
      "Heat ghee in a Dutch oven over medium-high heat; crackle cardamom pods, then sear lamb cubes 6 minutes until browned.",
      "Lower heat to low and whisk in yogurt 1 tbsp at a time for 4 minutes so it incorporates without curdling.",
      "Stir in Kashmiri chili, ground fennel, dry ginger, and 1 tsp salt for 2 minutes.",
      "Pour in saffron water, bring to a simmer, cover, and braise on low heat for 60 minutes until lamb is fork-tender."
    ],
    tips: [
      "Use mild Kashmiri chili powder for vibrant ruby color without overwhelming heat.",
      "Whisk yogurt off heat or on low temperature so the dairy stays glossy and smooth."
    ]
  },
  {
    id: 21,
    slug: "palak-paneer-charred-garlic-tadka",
    title: "Palak Paneer with Charred Garlic Tadka",
    category: "Desi Classics",
    categories: ["Desi Classics"],
    featured: false,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: 4,
    calories: 370,
    image: "/src/assets/images/recipe_garlic_butter_paneer_masala_1796805007192.jpg",
    summary:
      "Bright emerald spinach pureed with ginger and green chili, simmered with paneer cubes and topped with sizzling garlic ghee.",
    ingredients: [
      { amount: 10, unit: "oz", item: "fresh baby spinach" },
      { amount: 12, unit: "oz", item: "paneer, cubed" },
      { amount: 1, unit: "medium", item: "onion, finely chopped" },
      { amount: 5, unit: "cloves", item: "garlic, divided (3 minced, 2 sliced)" },
      { amount: 1, unit: "tbsp", item: "finely grated ginger" },
      { amount: 1, unit: "tsp", item: "ground cumin" },
      { amount: 2, unit: "tbsp", item: "ghee, divided" },
      { amount: 2, unit: "tbsp", item: "heavy cream" }
    ],
    steps: [
      "Blanch spinach in boiling water for 60 seconds, then plunge immediately into ice water. Blend smooth with 1/4 cup water.",
      "Heat 1 tbsp ghee in a skillet over medium heat; saute onion, minced garlic, and ginger 6 minutes until soft, then stir in cumin.",
      "Pour in emerald spinach puree and 1 tsp salt; simmer over low heat 4 minutes, then fold in paneer and cream.",
      "In a small pan, sizzle sliced garlic in remaining 1 tbsp ghee until golden brown and spoon directly over the serving bowl."
    ],
    tips: [
      "Shocking blanched spinach in ice water locks in vibrant green color instead of dull olive.",
      "Do not overcook the spinach puree after adding it back to the pan."
    ]
  },
  {
    id: 22,
    slug: "lahori-chana-masala-pickled-onions",
    title: "Lahori Chana Masala with Pickled Red Onions",
    category: "Desi Classics",
    categories: ["Desi Classics", "Quick 15-Min"],
    featured: false,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 4,
    calories: 320,
    image: "/src/assets/images/recipe_crispy_samosa_chaat_1796805007491.jpg",
    summary:
      "Tender chickpeas simmered in dark roasted cumin, black pepper, amchoor, and caramelized onion gravy topped with pickled onions.",
    ingredients: [
      { amount: 2, unit: "cans", item: "15-oz chickpeas, drained and liquid reserved" },
      { amount: 2, unit: "tbsp", item: "ghee or cooking oil" },
      { amount: 1, unit: "medium", item: "red onion, finely diced" },
      { amount: 1, unit: "tbsp", item: "ginger-garlic paste" },
      { amount: 1.5, unit: "tsp", item: "roasted ground cumin" },
      { amount: 1, unit: "tsp", item: "ground coriander" },
      { amount: 0.75, unit: "tsp", item: "amchoor (dried mango powder)" },
      { amount: 0.5, unit: "tsp", item: "crushed black pepper" }
    ],
    steps: [
      "Heat ghee in a skillet over medium-high heat; cook diced onion 6 minutes until deep golden brown.",
      "Add ginger-garlic paste, cumin, coriander, and black pepper for 60 seconds.",
      "Add chickpeas and 1/2 cup reserved chickpea liquid; mash a handful of chickpeas to thicken the gravy.",
      "Simmer uncovered over medium heat 6 minutes, stir in amchoor, and top with quick lemon-pickled red onions."
    ],
    tips: [
      "Using reserved chickpea liquid (aquafaba) gives Lahori chana its signature velvety, restaurant-style sheen.",
      "Browning the onions thoroughly creates deep color without needing tea bags."
    ]
  },
  {
    id: 23,
    slug: "seekh-kebab-skillet-bake-mint-raita",
    title: "Seekh Kebab Skillet Bake with Mint Raita",
    category: "Desi Classics",
    categories: ["Desi Classics", "Street Food"],
    featured: false,
    prepTime: "15 min",
    cookTime: "15 min",
    servings: 4,
    calories: 410,
    image: "/src/assets/images/recipe_lahori_chicken_skewers_1796803532403.jpg",
    summary:
      "Juicy spiced minced lamb or beef seekh logs seared in a cast-iron skillet with blistered peppers, onions, and cooling mint raita.",
    ingredients: [
      { amount: 1.25, unit: "lb", item: "ground lamb or 85% lean ground beef" },
      { amount: 1, unit: "tbsp", item: "ginger-garlic paste" },
      { amount: 1, unit: "tsp", item: "ground cumin" },
      { amount: 1, unit: "tsp", item: "crushed coriander seeds" },
      { amount: 0.5, unit: "tsp", item: "garam masala" },
      { amount: 3, unit: "tbsp", item: "finely chopped cilantro and mint" },
      { amount: 1, unit: "medium", item: "red onion and 1 bell pepper, sliced" },
      { amount: 0.5, unit: "cup", item: "yogurt whisked with 1 tbsp mint chutney" }
    ],
    steps: [
      "Knead ground meat with ginger-garlic paste, cumin, coriander, garam masala, herbs, and 1 tsp salt for 2 minutes until tacky.",
      "Shape mixture into 8 compact 5-inch logs.",
      "Sear kebabs in a hot oiled cast-iron skillet over medium-high heat for 8–10 minutes, turning all sides until browned.",
      "Toss sliced onions and peppers into the skillet juices for the final 3 minutes and serve sizzling with mint raita."
    ],
    tips: [
      "Kneading the spiced meat mixture for 2 full minutes binds proteins so kebabs stay juicy without breadcrumbs.",
      "Do not press down on kebabs while searing."
    ]
  },
  {
    id: 24,
    slug: "saffron-mutton-yakhni-pulao",
    title: "Saffron Mutton Yakhni Pulao",
    category: "Desi Classics",
    categories: ["Desi Classics"],
    featured: false,
    prepTime: "20 min",
    cookTime: "60 min",
    servings: 6,
    calories: 545,
    image: "/src/assets/images/recipe_hyderabadi_biryani_pot_1796805006941.jpg",
    summary:
      "Delicate basmati rice cooked in fragrant whole-spice mutton bone broth with caramelized onions and saffron.",
    ingredients: [
      { amount: 1.5, unit: "lb", item: "bone-in lamb or mutton pieces" },
      { amount: 2, unit: "cups", item: "aged basmati rice, soaked 30 min" },
      { amount: 1, unit: "tbsp", item: "whole coriander seeds and 1 tbsp fennel seeds (for broth)" },
      { amount: 2, unit: "medium", item: "onions, thinly sliced" },
      { amount: 3, unit: "tbsp", item: "ghee" },
      { amount: 1, unit: "tbsp", item: "ginger-garlic paste" },
      { amount: 3.25, unit: "cups", item: "strained hot mutton broth (yakhni)" },
      { amount: 1, unit: "pinch", item: "saffron steeped in 2 tbsp warm milk" }
    ],
    steps: [
      "Simmer mutton with 4.5 cups water, coriander seeds, fennel seeds, 1 bay leaf, and 1 tsp salt for 45 minutes until tender; strain broth and reserve meat.",
      "In a wide pot, fry sliced onions in ghee over medium-high heat for 8 minutes until golden. Add ginger-garlic paste and cooked mutton for 3 minutes.",
      "Gently fold in drained soaked rice and pour in 3.25 cups hot strained yakhni broth.",
      "Boil uncovered 5 minutes until water drops to rice level, drizzle saffron milk, cover tightly, and steam on lowest heat for 15 minutes."
    ],
    tips: [
      "Measure strained yakhni broth accurately (roughly 1.5 to 1.6x rice volume) for distinct, fluffy grains.",
      "Let the covered pot rest 10 minutes before opening."
    ]
  },
  {
    id: 25,
    slug: "15-minute-crispy-hot-honey-halloumi-bowls",
    title: "15-Minute Crispy Hot-Honey Halloumi Rice Bowls",
    category: "Quick 15-Min",
    categories: ["Quick 15-Min", "Trending 2026"],
    featured: false,
    prepTime: "5 min",
    cookTime: "10 min",
    servings: 2,
    calories: 510,
    image: "/src/assets/images/recipe_hot_honey_halloumi_bowl_1796805450235.jpg",
    summary:
      "Golden pan-seared halloumi slices glazed in chili hot honey over warm jasmine rice, crisp cucumber, and avocado.",
    ingredients: [
      { amount: 8, unit: "oz", item: "halloumi cheese, sliced 1/3-inch thick" },
      { amount: 2, unit: "cups", item: "steamed jasmine or basmati rice, warmed" },
      { amount: 2, unit: "tbsp", item: "chili hot honey" },
      { amount: 1, unit: "tsp", item: "olive oil" },
      { amount: 1, unit: "cup", item: "diced Persian cucumber" },
      { amount: 1, unit: "ripe", item: "avocado, sliced" },
      { amount: 1, unit: "tbsp", item: "fresh lime juice and toasted sesame seeds" }
    ],
    steps: [
      "Pat halloumi slices dry with paper towels.",
      "Heat olive oil in a nonstick skillet over medium-high heat; sear halloumi 2 minutes per side until deeply golden brown.",
      "Reduce heat to low, drizzle hot honey over the cheese in the pan, and flip once for 20 seconds to glaze.",
      "Divide warm rice into bowls, top with cucumber, avocado, glazed halloumi, lime juice, and sesame seeds."
    ],
    tips: [
      "Patting halloumi dry ensures rapid browning instead of releasing salty whey.",
      "Serve immediately while halloumi is warm and squeaky-soft inside."
    ]
  },
  {
    id: 26,
    slug: "10-minute-garlic-tadka-masoor-dal",
    title: "10-Minute Garlic Tadka Masoor Dal",
    category: "Quick 15-Min",
    categories: ["Quick 15-Min", "Desi Classics"],
    featured: false,
    prepTime: "2 min",
    cookTime: "10 min",
    servings: 3,
    calories: 260,
    image: "/src/assets/images/recipe_black_dal_makhani_1796805450071.jpg",
    summary:
      "Fast-cooking split red lentils simmered with turmeric and finished with sizzling cumin, sliced garlic, and red chili ghee.",
    ingredients: [
      { amount: 1, unit: "cup", item: "split red lentils (masoor dal), rinsed" },
      { amount: 3, unit: "cups", item: "water" },
      { amount: 0.5, unit: "tsp", item: "ground turmeric" },
      { amount: 1, unit: "tsp", item: "kosher salt" },
      { amount: 2, unit: "tbsp", item: "ghee or butter" },
      { amount: 1, unit: "tsp", item: "whole cumin seeds" },
      { amount: 4, unit: "cloves", item: "garlic, thinly sliced" },
      { amount: 2, unit: "whole", item: "dried red chilies" }
    ],
    steps: [
      "Combine rinsed red lentils, water, turmeric, and salt in a saucepan over high heat; boil, then simmer uncovered over medium heat for 8–9 minutes until creamy.",
      "Meanwhile, heat ghee in a small tadka pan over medium heat.",
      "Add cumin seeds, sliced garlic, and dried red chilies; fry 60 seconds until garlic edges turn golden.",
      "Pour sizzling tadka directly over the hot dal and stir gently before serving."
    ],
    tips: [
      "Split red lentils require zero soaking and break down completely in under 10 minutes.",
      "Pull the garlic tadka off heat as soon as edges turn pale gold—it finishes browning in residual heat."
    ]
  },
  {
    id: 27,
    slug: "15-minute-ginger-scallion-chicken-lettuce-cups",
    title: "15-Minute Ginger-Scallion Chicken Lettuce Cups",
    category: "Quick 15-Min",
    categories: ["Quick 15-Min"],
    featured: false,
    prepTime: "5 min",
    cookTime: "10 min",
    servings: 3,
    calories: 310,
    image: "/src/assets/images/recipe_lahori_chicken_skewers_1796803532403.jpg",
    summary:
      "Savory seared ground chicken glazed with soy, fresh ginger, garlic, and scallions, scooped into crisp butter lettuce leaves.",
    ingredients: [
      { amount: 1, unit: "lb", item: "ground chicken" },
      { amount: 1, unit: "tbsp", item: "sesame or neutral oil" },
      { amount: 1, unit: "tbsp", item: "freshly grated ginger" },
      { amount: 3, unit: "cloves", item: "garlic, minced" },
      { amount: 2, unit: "tbsp", item: "low-sodium soy sauce" },
      { amount: 1, unit: "tbsp", item: "hoisin or oyster sauce" },
      { amount: 4, unit: "stalks", item: "scallions, thinly sliced" },
      { amount: 1, unit: "head", item: "crisp butter or romaine lettuce leaves" }
    ],
    steps: [
      "Heat oil in a wide skillet over high heat. Add ground chicken and cook 5 minutes without stirring much until browned and crumbled.",
      "Stir in ginger and garlic for 60 seconds until aromatic.",
      "Pour in soy sauce and hoisin sauce; cook 2 minutes until glazed.",
      "Toss with sliced scallions off heat and spoon into chilled crisp lettuce cups."
    ],
    tips: [
      "Letting ground chicken sit untouched for 2 minutes first creates flavorful browned bits.",
      "Rinse and spin lettuce leaves dry so every cup stays crunchy."
    ]
  },
  {
    id: 28,
    slug: "12-minute-creamy-gochujang-butter-udon",
    title: "12-Minute Creamy Gochujang & Butter Udon",
    category: "Quick 15-Min",
    categories: ["Quick 15-Min", "Trending 2026"],
    featured: false,
    prepTime: "3 min",
    cookTime: "9 min",
    servings: 2,
    calories: 490,
    image: "/src/assets/images/recipe_garlic_chili_noodles_1796803532054.jpg",
    summary:
      "Thick, bouncy udon noodles emulsified in melted butter, sweet-spicy gochujang, garlic, heavy cream, and toasted nori.",
    ingredients: [
      { amount: 14, unit: "oz", item: "vacuum-packed fresh udon noodles" },
      { amount: 2, unit: "tbsp", item: "unsalted butter" },
      { amount: 1.5, unit: "tbsp", item: "Korean gochujang chili paste" },
      { amount: 3, unit: "cloves", item: "garlic, minced" },
      { amount: 0.33, unit: "cup", item: "heavy cream" },
      { amount: 1, unit: "tbsp", item: "soy sauce" },
      { amount: 0.25, unit: "cup", item: "noodle cooking water" },
      { amount: 2, unit: "stalks", item: "sliced scallions and sesame seeds" }
    ],
    steps: [
      "Loosen udon noodles in boiling water for 2 minutes; reserve 1/4 cup water and drain.",
      "Melt butter in the same pan over medium-low heat; cook garlic 45 seconds, then whisk in gochujang for 30 seconds.",
      "Add heavy cream, soy sauce, and reserved noodle water; simmer 2 minutes until smooth coral-red.",
      "Toss udon noodles into the sauce for 1 minute until thickly coated and top with scallions and sesame seeds."
    ],
    tips: [
      "Do not overboil pre-cooked udon—2 minutes in simmering water keeps them springy.",
      "Add an extra splash of cream if you prefer milder spice."
    ]
  },
  {
    id: 29,
    slug: "15-minute-crispy-masala-egg-bhurji-toast",
    title: "15-Minute Crispy Masala Egg Bhurji Toast",
    category: "Quick 15-Min",
    categories: ["Quick 15-Min", "Street Food"],
    featured: false,
    prepTime: "5 min",
    cookTime: "8 min",
    servings: 2,
    calories: 360,
    image: "/src/assets/images/recipe_chili_smash_paratha_1796803531928.jpg",
    summary:
      "Soft-scrambled spiced Desi eggs with tomatoes, green chili, and cilantro piled onto buttery crisp toasted sourdough.",
    ingredients: [
      { amount: 4, unit: "large", item: "eggs, lightly beaten" },
      { amount: 1.5, unit: "tbsp", item: "salted butter, divided" },
      { amount: 0.33, unit: "cup", item: "finely diced red onion" },
      { amount: 0.33, unit: "cup", item: "finely diced Roma tomato" },
      { amount: 1, unit: "small", item: "serrano chili, minced" },
      { amount: 0.5, unit: "tsp", item: "ground cumin and 0.25 tsp turmeric" },
      { amount: 2, unit: "thick", item: "slices crusty sourdough bread" },
      { amount: 2, unit: "tbsp", item: "chopped fresh cilantro" }
    ],
    steps: [
      "Toast sourdough slices in 1/2 tbsp butter in a skillet over medium heat until crisp; set aside on plates.",
      "Melt remaining 1 tbsp butter over medium heat; saute onion and chili 3 minutes, then add tomato, cumin, turmeric, and 1/2 tsp salt for 2 minutes.",
      "Pour in beaten eggs, reduce heat to low, and fold gently with a spatula for 2 minutes until soft curds form.",
      "Fold in cilantro off heat and pile warm masala eggs onto toasted sourdough."
    ],
    tips: [
      "Pull bhurji off the burner while still slightly glossy so eggs stay custardy on warm toast.",
      "Dice tomatoes finely so they cook down fast without watering the eggs."
    ]
  },
  {
    id: 30,
    slug: "15-minute-lemon-herb-tandoori-shrimp",
    title: "15-Minute Lemon Herb Tandoori Shrimp Skillet",
    category: "Quick 15-Min",
    categories: ["Quick 15-Min", "Desi Classics"],
    featured: false,
    prepTime: "7 min",
    cookTime: "6 min",
    servings: 3,
    calories: 255,
    image: "/src/assets/images/recipe_garlic_butter_paneer_masala_1796805007192.jpg",
    summary:
      "Jumbo shrimp marinated in tandoori spices and seared hot in garlic butter, finished with bright lemon juice and cilantro.",
    ingredients: [
      { amount: 1, unit: "lb", item: "peeled deveined jumbo shrimp, patted dry" },
      { amount: 2, unit: "tbsp", item: "unsalted butter or ghee" },
      { amount: 1.5, unit: "tsp", item: "tandoori masala spice" },
      { amount: 0.5, unit: "tsp", item: "Kashmiri chili powder" },
      { amount: 3, unit: "cloves", item: "garlic, minced" },
      { amount: 2, unit: "tbsp", item: "fresh lemon juice" },
      { amount: 2, unit: "tbsp", item: "chopped cilantro" }
    ],
    steps: [
      "Toss dried shrimp in a bowl with tandoori masala, Kashmiri chili, and 1/2 tsp salt.",
      "Melt butter in a large skillet over high heat until foaming.",
      "Arrange shrimp in a single layer and sear 90 seconds per side until pink and lightly charred at the edges.",
      "Toss in minced garlic for 30 seconds, remove from heat, and finish with lemon juice and cilantro."
    ],
    tips: [
      "Cooking shrimp in a single uncrowded layer prevents rubbery steaming.",
      "Add garlic at the very end so it scents the butter without burning."
    ]
  },
  {
    id: 31,
    slug: "10-minute-whipped-feta-red-pepper-flatbread",
    title: "10-Minute Whipped Feta & Roasted Red Pepper Flatbread",
    category: "Quick 15-Min",
    categories: ["Quick 15-Min"],
    featured: false,
    prepTime: "5 min",
    cookTime: "5 min",
    servings: 2,
    calories: 390,
    image: "/src/assets/images/recipe_cranberry_feta_rigatoni_1796804160552.jpg",
    summary:
      "Warm blistered naan smeared with garlicky whipped feta, sweet roasted red peppers, za'atar, and pomegranate molasses.",
    ingredients: [
      { amount: 2, unit: "pieces", item: "stone-baked garlic naan or pita flatbreads" },
      { amount: 4, unit: "oz", item: "feta cheese" },
      { amount: 2, unit: "tbsp", item: "Greek yogurt" },
      { amount: 0.33, unit: "cup", item: "sliced jarred roasted red peppers" },
      { amount: 1, unit: "tbsp", item: "extra-virgin olive oil" },
      { amount: 1, unit: "tsp", item: "za'atar spice blend" },
      { amount: 1, unit: "tbsp", item: "pomegranate molasses or balsamic glaze" }
    ],
    steps: [
      "Blend feta, Greek yogurt, and olive oil in a mini processor for 30 seconds until airy and whipped.",
      "Toast naan in a hot dry skillet or 425°F (220°C) oven for 3–4 minutes until crisp around the edges.",
      "Spread whipped feta thick over warm flatbreads, top with roasted red peppers, dust with za'atar, and drizzle pomegranate molasses."
    ],
    tips: [
      "Greek yogurt turns salty block feta silky and spreadable in seconds.",
      "Brush edges with olive oil before toasting for extra crunch."
    ]
  },
  {
    id: 32,
    slug: "15-minute-chili-crisp-cucumber-tofu-salad",
    title: "15-Minute Chili Crisp Cucumber Salad with Crispy Tofu",
    category: "Quick 15-Min",
    categories: ["Quick 15-Min", "Trending 2026"],
    featured: false,
    prepTime: "7 min",
    cookTime: "8 min",
    servings: 2,
    calories: 325,
    image: "/src/assets/images/recipe_hot_honey_halloumi_bowl_1796805450235.jpg",
    summary:
      "Smashed chilled Persian cucumbers and pan-crisped tofu cubes tossed in black vinegar, soy, toasted sesame, and chili crisp.",
    ingredients: [
      { amount: 8, unit: "oz", item: "extra-firm tofu, pressed and cubed" },
      { amount: 3, unit: "whole", item: "Persian cucumbers, smashed and chopped" },
      { amount: 1.5, unit: "tbsp", item: "crunchy chili crisp oil" },
      { amount: 1, unit: "tbsp", item: "soy sauce" },
      { amount: 1, unit: "tbsp", item: "rice vinegar or black vinegar" },
      { amount: 1, unit: "tbsp", item: "cornstarch" },
      { amount: 1, unit: "tbsp", item: "neutral oil for searing" }
    ],
    steps: [
      "Toss cubed tofu with cornstarch and a pinch of salt. Sear in oiled skillet over medium-high heat for 7–8 minutes until golden on all sides.",
      "Whisk chili crisp, soy sauce, and vinegar in a serving bowl.",
      "Toss smashed cucumbers in the dressing, top with hot crispy tofu, and serve immediately."
    ],
    tips: [
      "Smashing cucumbers with the flat side of a knife creates craggy edges that hold onto chili oil.",
      "Add crispy tofu right before eating to preserve contrast."
    ]
  },
  {
    id: 33,
    slug: "15-minute-garlic-butter-naan-margherita",
    title: "15-Minute Garlic Butter Naan Margherita Pizza",
    category: "Quick 15-Min",
    categories: ["Quick 15-Min"],
    featured: false,
    prepTime: "5 min",
    cookTime: "8 min",
    servings: 2,
    calories: 440,
    image: "/src/assets/images/recipe_chili_smash_paratha_1796803531928.jpg",
    summary:
      "Crisp garlic naan crusts topped with crushed San Marzano tomatoes, fresh mozzarella pearls, basil, and chili flakes.",
    ingredients: [
      { amount: 2, unit: "pieces", item: "oven-baked garlic naan breads" },
      { amount: 0.5, unit: "cup", item: "crushed canned tomatoes seasoned with 1 pinch salt" },
      { amount: 4, unit: "oz", item: "fresh mozzarella, torn into bite-size pieces" },
      { amount: 1, unit: "tbsp", item: "melted garlic butter" },
      { amount: 0.25, unit: "cup", item: "fresh basil leaves" },
      { amount: 0.25, unit: "tsp", item: "crushed red pepper flakes" }
    ],
    steps: [
      "Preheat oven to 450°F (230°C) with a baking sheet inside for 5 minutes.",
      "Brush naan edges with garlic butter, spread tomato sauce thinly, and scatter torn mozzarella.",
      "Bake directly on the hot sheet for 7–8 minutes until cheese bubbles and crust chars.",
      "Scatter fresh basil leaves and chili flakes before slicing."
    ],
    tips: [
      "Preheating the baking sheet guarantees a crisp bottom crust instead of floppy naan.",
      "Keep tomato sauce light so the flatbread stays airy."
    ]
  },
  {
    id: 34,
    slug: "crispy-aloo-tikki-burger-tamarind-slaw",
    title: "Crispy Aloo Tikki Burger with Tamarind Slaw",
    category: "Street Food",
    categories: ["Street Food", "Desi Classics"],
    featured: false,
    prepTime: "15 min",
    cookTime: "15 min",
    servings: 4,
    calories: 420,
    image: "/src/assets/images/recipe_karachi_bun_kebab_plate_1796804159824.jpg",
    summary:
      "Golden herb-spiced mashed potato and pea patties fried crisp, tucked inside toasted buns with tangy cabbage slaw and mint mayo.",
    ingredients: [
      { amount: 3, unit: "medium", item: "boiled russet potatoes, cooled and mashed" },
      { amount: 0.5, unit: "cup", item: "steamed green peas, lightly crushed" },
      { amount: 0.25, unit: "cup", item: "panko or fine breadcrumbs, plus extra for coating" },
      { amount: 1, unit: "tsp", item: "chaat masala and 0.5 tsp chili powder" },
      { amount: 4, unit: "whole", item: "toasted brioche burger buns" },
      { amount: 1, unit: "cup", item: "shredded red cabbage tossed with 2 tbsp tamarind glaze" },
      { amount: 0.25, unit: "cup", item: "mint chutney mixed with 2 tbsp mayo" }
    ],
    steps: [
      "Mix mashed potatoes, crushed peas, 1/4 cup breadcrumbs, chaat masala, chili powder, and 1 tsp salt; form into 4 thick patties and coat outer surfaces in extra breadcrumbs.",
      "Shallow-fry patties in 3 tbsp oil over medium heat for 4 minutes per side until deep golden and crisp.",
      "Spread mint mayo on toasted buns, stack crispy aloo tikki, and crown with tamarind cabbage slaw."
    ],
    tips: [
      "Let boiled potatoes cool completely before mashing so patties stay dry and crisp in the skillet.",
      "Chilling shaped patties 10 minutes firms up the edges before frying."
    ]
  },
  {
    id: 35,
    slug: "mumbai-masala-cheese-toastie",
    title: "Mumbai Masala Cheese Toastie",
    category: "Street Food",
    categories: ["Street Food", "Quick 15-Min"],
    featured: false,
    prepTime: "10 min",
    cookTime: "8 min",
    servings: 2,
    calories: 450,
    image: "/src/assets/images/recipe_chili_smash_paratha_1796803531928.jpg",
    summary:
      "Buttered white bread grilled golden around spiced masala mashed potato, green chutney, sliced cucumber, tomato, and sharp cheddar.",
    ingredients: [
      { amount: 4, unit: "slices", item: "soft sandwich bread" },
      { amount: 2, unit: "tbsp", item: "softened salted butter" },
      { amount: 2, unit: "tbsp", item: "green cilantro-mint chutney" },
      { amount: 0.75, unit: "cup", item: "warm spiced turmeric-mustard mashed potato" },
      { amount: 0.5, unit: "cup", item: "grated sharp cheddar cheese" },
      { amount: 6, unit: "thin", item: "slices cucumber, tomato, and red onion" },
      { amount: 0.5, unit: "tsp", item: "chaat masala" }
    ],
    steps: [
      "Butter one side of each bread slice and spread green chutney on the opposite inside faces.",
      "Layer warm spiced potato on two slices, top with cucumber, tomato, onion, chaat masala, and grated cheddar, then close butter-side out.",
      "Grill in a skillet or sandwich press over medium-low heat for 3–4 minutes per side until deeply golden and cheese melts."
    ],
    tips: [
      "Cook slowly over medium-low heat so the bread crisps without burning before the cheese melts.",
      "Slice diagonally and dust lightly with fine sev for street-stall finish."
    ]
  },
  {
    id: 36,
    slug: "crispy-pani-puri-spiced-mint-water",
    title: "Crispy Pani Puri Shots with Spiced Mint Water",
    category: "Street Food",
    categories: ["Street Food"],
    featured: false,
    prepTime: "15 min",
    cookTime: "0 min",
    servings: 4,
    calories: 210,
    image: "/src/assets/images/recipe_pani_puri_shots_1796805450800.jpg",
    summary:
      "Hollow crispy semolina shells stuffed with spiced potato-chickpea mash and dunked in chilled tangy mint-tamarind pani.",
    ingredients: [
      { amount: 24, unit: "shells", item: "crispy hollow puri shells" },
      { amount: 1, unit: "cup", item: "fresh mint and cilantro leaves packed" },
      { amount: 1, unit: "small", item: "green serrano chili and 0.5-inch ginger" },
      { amount: 2, unit: "tbsp", item: "tamarind paste" },
      { amount: 1, unit: "tsp", item: "black salt (kala namak) and 1 tsp roasted cumin" },
      { amount: 3, unit: "cups", item: "ice-cold water" },
      { amount: 1, unit: "cup", item: "diced boiled potato mixed with chickpeas and chaat masala" }
    ],
    steps: [
      "Blend mint, cilantro, chili, ginger, tamarind paste, black salt, roasted cumin, and 1/2 cup water until completely smooth.",
      "Strain mixture into a pitcher, stir in remaining 2.5 cups ice-cold water, and chill until frosty.",
      "Tap a small thumb-sized hole in the top of each puri, fill with potato-chickpea mix, ladle in chilled mint pani, and enjoy in one bite."
    ],
    tips: [
      "Black salt (kala namak) gives street pani its unmistakable savory tang.",
      "Serve the spicy water ice cold for peak refreshment."
    ]
  },
  {
    id: 37,
    slug: "chicken-tikka-kathi-roll",
    title: "Chicken Tikka Kathi Roll in Flaky Paratha",
    category: "Street Food",
    categories: ["Street Food", "Desi Classics"],
    featured: false,
    prepTime: "15 min",
    cookTime: "15 min",
    servings: 4,
    calories: 510,
    image: "/src/assets/images/recipe_chicken_tikka_kathi_roll_1796805451340.jpg",
    summary:
      "Charred spiced chicken tikka strips wrapped inside egg-griddled flaky parathas with crisp red onions, lime, and green chutney.",
    ingredients: [
      { amount: 1, unit: "lb", item: "boneless chicken thighs, cut into strips" },
      { amount: 0.25, unit: "cup", item: "thick yogurt with 1 tbsp tikka spice and 1 tbsp lemon juice" },
      { amount: 4, unit: "pieces", item: "flaky lachha parathas" },
      { amount: 2, unit: "large", item: "eggs, lightly beaten" },
      { amount: 0.5, unit: "cup", item: "thinly sliced red onions tossed in lime juice" },
      { amount: 0.25, unit: "cup", item: "green mint chutney" }
    ],
    steps: [
      "Marinate chicken strips in spiced yogurt 10 minutes, then sear in an oiled skillet over high heat for 7 minutes until charred.",
      "Cook each paratha in a flat skillet 2 minutes; pour 2 tbsp beaten egg on top, flip 45 seconds to set egg onto the flatbread.",
      "Pile charred chicken, lime-pickled onions, and mint chutney down the center, roll tightly in parchment, and serve hot."
    ],
    tips: [
      "Cooking a thin egg layer directly onto the paratha creates the classic Kolkata kathi roll texture.",
      "Wrap the bottom half in parchment paper to catch drips."
    ]
  },
  {
    id: 38,
    slug: "crispy-hot-honey-smashed-potato-platter",
    title: "Crispy Hot-Honey Smashed Potato Party Platter",
    category: "Street Food",
    categories: ["Street Food", "Trending 2026"],
    featured: false,
    prepTime: "15 min",
    cookTime: "35 min",
    servings: 4,
    calories: 390,
    image: "/src/assets/images/recipe_loaded_tandoori_fries_1796805008538.jpg",
    summary:
      "Boiled baby potatoes smashed crisp, roasted golden with Parmesan, and piled over sour cream with hot honey and pomegranate.",
    ingredients: [
      { amount: 1.5, unit: "lb", item: "baby Yukon gold potatoes, scrubbed" },
      { amount: 3, unit: "tbsp", item: "olive oil" },
      { amount: 1, unit: "tsp", item: "kosher salt and 0.5 tsp garlic powder" },
      { amount: 0.25, unit: "cup", item: "grated Parmigiano-Reggiano" },
      { amount: 0.5, unit: "cup", item: "thick sour cream or labneh" },
      { amount: 2, unit: "tbsp", item: "chili hot honey" },
      { amount: 3, unit: "tbsp", item: "pomegranate arils and snipped chives" }
    ],
    steps: [
      "Boil baby potatoes in salted water for 15 minutes until tender; drain and steam dry 3 minutes.",
      "Preheat oven to 425°F (220°C). Smash potatoes flat on an oiled baking sheet with a glass bottom, brush with olive oil, and dust with garlic powder and Parmesan.",
      "Roast 25–30 minutes until deeply golden and crisp around the edges.",
      "Swipe sour cream onto a platter, stack hot potatoes, drizzle with hot honey, and scatter pomegranate and chives."
    ],
    tips: [
      "Steaming potatoes dry in the colander helps skins blister crisp in the oven.",
      "Pick evenly sized baby potatoes so all roast at the same pace."
    ]
  },
  {
    id: 39,
    slug: "street-style-paneer-bhurji-pav",
    title: "Street-Style Paneer Bhurji Pav",
    category: "Street Food",
    categories: ["Street Food", "Quick 15-Min"],
    featured: false,
    prepTime: "8 min",
    cookTime: "12 min",
    servings: 3,
    calories: 430,
    image: "/src/assets/images/recipe_karachi_bun_kebab_plate_1796804159824.jpg",
    summary:
      "Crumbled paneer sautéed in butter with onions, tomatoes, pav bhaji masala, and green chili, served beside toasted dinner rolls.",
    ingredients: [
      { amount: 10, unit: "oz", item: "paneer, crumbled fine by hand" },
      { amount: 2, unit: "tbsp", item: "unsalted butter, divided" },
      { amount: 1, unit: "medium", item: "onion and 1 tomato, finely chopped" },
      { amount: 1.5, unit: "tsp", item: "pav bhaji masala" },
      { amount: 0.25, unit: "tsp", item: "ground turmeric" },
      { amount: 6, unit: "soft", item: "ladi pav or slider rolls, halved" },
      { amount: 2, unit: "tbsp", item: "chopped cilantro and lemon wedges" }
    ],
    steps: [
      "Melt 1 tbsp butter in a skillet over medium heat; saute onion 4 minutes, then add tomato, pav bhaji masala, turmeric, and 1/2 tsp salt for 3 minutes.",
      "Fold in crumbled paneer and 2 tbsp water; cook 3 minutes over medium-low heat until juicy and coated.",
      "Toast halved pav rolls in remaining 1 tbsp butter until golden; garnish bhurji with cilantro and lemon."
    ],
    tips: [
      "A splash of water keeps crumbled paneer moist rather than dry.",
      "Finish with fresh lime or lemon right before scooping with buttered pav."
    ]
  },
  {
    id: 40,
    slug: "crunchy-bhel-puri-puffed-rice",
    title: "Crunchy Bhel Puri with Puffed Rice & Mango",
    category: "Street Food",
    categories: ["Street Food", "Quick 15-Min"],
    featured: false,
    prepTime: "10 min",
    cookTime: "0 min",
    servings: 4,
    calories: 245,
    image: "/src/assets/images/recipe_crispy_samosa_chaat_1796805007491.jpg",
    summary:
      "Airy puffed rice and crushed papdi tossed with diced tomato, onion, crisp mango, fine sev, mint chutney, and tamarind glaze.",
    ingredients: [
      { amount: 3, unit: "cups", item: "crisp puffed rice (murmura)" },
      { amount: 0.5, unit: "cup", item: "crushed crunchy papdi or puri chips" },
      { amount: 0.5, unit: "cup", item: "finely diced firm green mango or apple" },
      { amount: 0.5, unit: "cup", item: "seeded diced tomato and red onion" },
      { amount: 3, unit: "tbsp", item: "tamarind-date chutney" },
      { amount: 2, unit: "tbsp", item: "spicy green mint chutney" },
      { amount: 0.5, unit: "cup", item: "fine crunchy sev and cilantro" }
    ],
    steps: [
      "Toast puffed rice in a dry skillet over low heat for 2 minutes if not crisp; cool completely.",
      "Toss puffed rice, papdi, mango, tomato, onion, and 1 tsp chaat masala in a large bowl.",
      "Drizzle tamarind and mint chutneys, toss briskly for 15 seconds, scatter sev and cilantro, and serve immediately."
    ],
    tips: [
      "Seed tomatoes before dicing so wet juice doesn't soften the puffed rice.",
      "Serve immediately—bhel loses crunch within 10 minutes of mixing."
    ]
  },
  {
    id: 41,
    slug: "korean-desi-fried-chicken-bao",
    title: "Crispy Korean-Desi Fried Chicken Bao Buns",
    category: "Street Food",
    categories: ["Street Food", "Trending 2026"],
    featured: false,
    prepTime: "15 min",
    cookTime: "15 min",
    servings: 4,
    calories: 470,
    image: "/src/assets/images/recipe_chicken_tikka_kathi_roll_1796805451340.jpg",
    summary:
      "Fluffy steamed bao buns stuffed with crunchy spiced chicken tenders tossed in gochujang-tamarind glaze and pickled cucumbers.",
    ingredients: [
      { amount: 8, unit: "pieces", item: "steamed folded lotus leaf bao buns" },
      { amount: 1, unit: "lb", item: "boneless chicken strips" },
      { amount: 0.5, unit: "cup", item: "cornstarch seasoned with 1 tsp Kashmiri chili and salt" },
      { amount: 2, unit: "tbsp", item: "gochujang mixed with 2 tbsp tamarind glaze and 1 tbsp honey" },
      { amount: 0.5, unit: "cup", item: "quick-pickled sliced cucumbers" },
      { amount: 2, unit: "tbsp", item: "toasted sesame seeds and cilantro" }
    ],
    steps: [
      "Coat chicken strips in seasoned cornstarch and air-fry at 400°F (205°C) for 12 minutes (or shallow-fry 6 minutes) until crisp.",
      "Steam bao buns over simmering water for 4 minutes until pillowy.",
      "Toss hot crispy chicken in gochujang-tamarind glaze, tuck into warm bao with pickled cucumbers, and top with sesame and cilantro."
    ],
    tips: [
      "Cornstarch gives chicken a shatteringly crisp crust that stays crunchy under glaze.",
      "Cover steamed bao with a damp towel until assembly so they stay soft."
    ]
  },
  {
    id: 42,
    slug: "crispy-rice-paper-tteokbokki-chili-crisp",
    title: "Crispy Rice Paper Tteokbokki with Chili Crisp",
    category: "Trending 2026",
    categories: ["Trending 2026", "Quick 15-Min"],
    featured: false,
    prepTime: "8 min",
    cookTime: "7 min",
    servings: 2,
    calories: 380,
    image: "/src/assets/images/recipe_garlic_chili_noodles_1796803532054.jpg",
    summary:
      "Chewy rolled rice paper cylinders pan-seared crisp and glazed in sweet-spicy gochujang, chili crisp, and melted mozzarella.",
    ingredients: [
      { amount: 12, unit: "sheets", item: "round rice paper wrappers" },
      { amount: 1.5, unit: "tbsp", item: "gochujang chili paste" },
      { amount: 1, unit: "tbsp", item: "crunchy chili crisp oil" },
      { amount: 1, unit: "tbsp", item: "soy sauce and 1 tbsp honey" },
      { amount: 0.25, unit: "cup", item: "water" },
      { amount: 0.33, unit: "cup", item: "shredded low-moisture mozzarella" },
      { amount: 2, unit: "stalks", item: "sliced scallions and sesame seeds" }
    ],
    steps: [
      "Dip 2 stacked rice paper sheets into warm water for 5 seconds, lay flat, and roll tightly into a chewy cigar; cut into 2-inch logs. Repeat to make 6 logs.",
      "Sear rice paper logs in an oiled nonstick pan over medium heat for 3 minutes until lightly blistered.",
      "Pour in whisked gochujang, chili crisp, soy, honey, and water; simmer 2 minutes until sticky.",
      "Scatter mozzarella on top, cover 1 minute until melted, and garnish with scallions and sesame seeds."
    ],
    tips: [
      "Stacking two sheets per roll creates the ideal bouncy, chewy tteokbokki bite.",
      "Use a nonstick pan so rice paper rolls never stick while crisping."
    ]
  },
  {
    id: 43,
    slug: "whipped-ricotta-hot-honey-carrots",
    title: "Whipped Ricotta & Hot-Honey Charred Carrots",
    category: "Trending 2026",
    categories: ["Trending 2026"],
    featured: false,
    prepTime: "10 min",
    cookTime: "25 min",
    servings: 4,
    calories: 310,
    image: "/src/assets/images/recipe_hot_honey_halloumi_bowl_1796805450235.jpg",
    summary:
      "Cumin-roasted baby carrots caramelized in hot honey and plated over lemon-whipped ricotta with toasted pistachios.",
    ingredients: [
      { amount: 1.5, unit: "lb", item: "slender baby carrots, halved lengthwise" },
      { amount: 2, unit: "tbsp", item: "olive oil" },
      { amount: 1, unit: "tsp", item: "ground cumin and 0.5 tsp kosher salt" },
      { amount: 2, unit: "tbsp", item: "chili hot honey" },
      { amount: 1, unit: "cup", item: "whole-milk ricotta cheese" },
      { amount: 1, unit: "tsp", item: "fresh lemon zest" },
      { amount: 2, unit: "tbsp", item: "toasted pistachios, chopped" }
    ],
    steps: [
      "Preheat oven to 425°F (220°C). Toss carrots with olive oil, cumin, and salt on a sheet pan and roast 22–25 minutes until charred and tender.",
      "Meanwhile, blend ricotta, lemon zest, and 1 pinch salt in a food processor for 30 seconds until silky smooth.",
      "Toss hot roasted carrots with hot honey, swipe whipped ricotta across a ceramic plate, pile carrots on top, and scatter pistachios."
    ],
    tips: [
      "Whipping whole-milk ricotta in a processor removes graininess for restaurant-smooth texture.",
      "Arrange carrots cut-side down on the baking sheet for deeper caramelization."
    ]
  },
  {
    id: 44,
    slug: "miso-brown-butter-mushroom-congee",
    title: "Miso Brown-Butter Mushroom Congee",
    category: "Trending 2026",
    categories: ["Trending 2026"],
    featured: false,
    prepTime: "10 min",
    cookTime: "35 min",
    servings: 4,
    calories: 340,
    image: "/src/assets/images/recipe_black_dal_makhani_1796805450071.jpg",
    summary:
      "Velvety jasmine rice porridge enriched with white miso and topped with crispy brown-butter shiitake mushrooms and soft-boiled eggs.",
    ingredients: [
      { amount: 0.75, unit: "cup", item: "jasmine rice, rinsed" },
      { amount: 6, unit: "cups", item: "chicken or vegetable broth" },
      { amount: 2, unit: "tbsp", item: "white miso paste" },
      { amount: 8, unit: "oz", item: "sliced shiitake or cremini mushrooms" },
      { amount: 2, unit: "tbsp", item: "unsalted butter" },
      { amount: 2, unit: "soft", item: "jammy 7-minute boiled eggs, halved" },
      { amount: 2, unit: "stalks", item: "sliced scallions and chili oil" }
    ],
    steps: [
      "Bring rinsed rice and broth to a boil, then simmer uncovered on medium-low for 30 minutes, stirring occasionally until thick and silky.",
      "Meanwhile, brown butter in a skillet over medium heat; sear mushrooms 7 minutes until crisp and nutty.",
      "Remove congee from heat and whisk in white miso paste.",
      "Ladle into warm bowls and top with brown-butter mushrooms, jammy egg halves, scallions, and chili oil."
    ],
    tips: [
      "Always whisk miso in off the heat so boiling doesn't dull its delicate savory aroma.",
      "Add an extra splash of hot water if reheating leftovers."
    ]
  },
  {
    id: 45,
    slug: "crispy-smashed-taco-quesadillas-chutney",
    title: "Crispy Smashed Taco Quesadillas with Green Chutney",
    category: "Trending 2026",
    categories: ["Trending 2026", "Quick 15-Min", "Street Food"],
    featured: false,
    prepTime: "5 min",
    cookTime: "10 min",
    servings: 3,
    calories: 440,
    image: "/src/assets/images/recipe_chili_smash_paratha_1796803531928.jpg",
    summary:
      "Spiced ground beef pressed ultra-thin onto flour tortillas, seared crisp in a hot skillet with melted cheddar, onions, and mint chutney.",
    ingredients: [
      { amount: 0.75, unit: "lb", item: "85% lean ground beef or lamb" },
      { amount: 6, unit: "small", item: "flour street-taco tortillas" },
      { amount: 1.5, unit: "tsp", item: "cumin, coriander, and chili blend" },
      { amount: 0.75, unit: "cup", item: "shredded sharp cheddar or Monterey Jack" },
      { amount: 0.25, unit: "cup", item: "finely diced red onion" },
      { amount: 0.25, unit: "cup", item: "green mint-cilantro chutney crema" }
    ],
    steps: [
      "Season meat with spice blend and 3/4 tsp salt; press thin raw patties directly onto one side of each tortilla right to the edges.",
      "Place tortillas meat-side down onto a blazing-hot dry skillet over medium-high heat; press firmly with a spatula for 3 minutes until browned.",
      "Flip meat-side up, scatter cheese over the meat, and cook 90 seconds until tortilla is crisp and cheese melts.",
      "Top with diced onion and mint chutney crema, fold, and serve hot."
    ],
    tips: [
      "Pressing meat paper-thin to the tortilla edge keeps it from shrinking away from the crust.",
      "Cook in a dry skillet—beef renders plenty of fat to crisp the tortilla."
    ]
  },
  {
    id: 46,
    slug: "roasted-tomato-coconut-curry-dumpling-bake",
    title: "Roasted Tomato & Coconut Curry Dumpling Bake",
    category: "Trending 2026",
    categories: ["Trending 2026"],
    featured: false,
    prepTime: "5 min",
    cookTime: "22 min",
    servings: 3,
    calories: 450,
    image: "/src/assets/images/recipe_cranberry_feta_rigatoni_1796804160552.jpg",
    summary:
      "Frozen potstickers baked directly in a rich coconut red curry and cherry tomato broth until silky underneath and golden on top.",
    ingredients: [
      { amount: 16, unit: "pieces", item: "frozen chicken or vegetable dumplings" },
      { amount: 1, unit: "can", item: "13.5-oz full-fat coconut milk" },
      { amount: 2, unit: "tbsp", item: "red curry paste" },
      { amount: 1, unit: "cup", item: "cherry tomatoes" },
      { amount: 1, unit: "tbsp", item: "soy sauce and 1 tsp brown sugar" },
      { amount: 1, unit: "tbsp", item: "crunchy chili crisp oil" },
      { amount: 2, unit: "tbsp", item: "fresh cilantro and lime wedges" }
    ],
    steps: [
      "Preheat oven to 400°F (205°C). Whisk coconut milk, red curry paste, soy sauce, and brown sugar directly in a ceramic baking dish.",
      "Nestle frozen dumplings and cherry tomatoes into the curry sauce.",
      "Cover tightly with foil and bake 15 minutes, then uncover and bake 7 minutes more until dumpling edges crisp and tomatoes burst.",
      "Drizzle with chili crisp, scatter cilantro, and squeeze fresh lime over top."
    ],
    tips: [
      "Shake full-fat coconut milk well before measuring so cream and water blend evenly.",
      "Covering during the first 15 minutes steams the frozen wrappers tender before crisping."
    ]
  },
  {
    id: 47,
    slug: "snow-globe-rosemary-cranberry-winter-spritz",
    title: "Snow Globe Rosemary & Cranberry Winter Spritz",
    category: "Drinks & Desserts",
    categories: ["Drinks & Desserts", "Quick 15-Min", "Trending 2026"],
    featured: false,
    prepTime: "10 min",
    cookTime: "0 min",
    servings: 2,
    calories: 115,
    image: "/src/assets/images/recipe_saffron_mango_lassi_1796803533399.jpg",
    summary:
      "Sparkling zero-proof winter spritz poured over a frozen rosemary-and-cranberry ice dome with spiced pear syrup and ginger beer.",
    ingredients: [
      { amount: 2, unit: "sprigs", item: "fresh rosemary, trimmed" },
      { amount: 10, unit: "whole", item: "fresh cranberries" },
      { amount: 1, unit: "cup", item: "chilled 100% cranberry juice" },
      { amount: 2, unit: "tbsp", item: "spiced pear or cinnamon simple syrup" },
      { amount: 1, unit: "tbsp", item: "fresh blood orange or lemon juice" },
      { amount: 1, unit: "cup", item: "chilled dry ginger beer" },
      { amount: 2, unit: "wheels", item: "fresh blood orange slices" }
    ],
    steps: [
      "Optional snow-globe ice base: Stand one rosemary sprig and 5 cranberries in two glasses with 1 inch water and freeze 3 hours until solid.",
      "Pour chilled cranberry juice, spiced pear syrup, and citrus juice over the frozen rosemary base.",
      "Slowly top with cold ginger beer to preserve bubbles and garnish with blood orange wheels."
    ],
    tips: [
      "Using boiled-then-cooled water produces crystal-clear ice around the rosemary needles.",
      "Chill mixers beforehand so the ice dome melts slowly."
    ]
  },
  {
    id: 48,
    slug: "brown-butter-cranberry-orange-babka",
    title: "Brown-Butter Cranberry Orange Swirl Babka",
    category: "Drinks & Desserts",
    categories: ["Drinks & Desserts", "Trending 2026"],
    featured: false,
    prepTime: "30 min",
    cookTime: "40 min",
    servings: 8,
    calories: 365,
    image: "/src/assets/images/recipe_gulab_jamun_pistachio_tart_1796805009422.jpg",
    summary:
      "Tender brioche braided around tart cranberry-orange jam, browned butter, and cardamom, glazed warm from the oven.",
    ingredients: [
      { amount: 3, unit: "cups", item: "all-purpose flour" },
      { amount: 2.25, unit: "tsp", item: "instant dry yeast" },
      { amount: 0.33, unit: "cup", item: "granulated sugar" },
      { amount: 0.5, unit: "cup", item: "warm whole milk" },
      { amount: 2, unit: "large", item: "eggs, room temperature" },
      { amount: 6, unit: "tbsp", item: "browned unsalted butter, cooled" },
      { amount: 1.5, unit: "cups", item: "fresh cranberries" },
      { amount: 0.33, unit: "cup", item: "dark brown sugar and 1 tbsp orange zest" },
      { amount: 0.5, unit: "tsp", item: "ground cardamom" }
    ],
    steps: [
      "Knead flour, yeast, 1/4 cup sugar, 1/2 tsp salt, warm milk, eggs, and browned butter 8 minutes until smooth; rise 1 hour.",
      "Simmer cranberries, brown sugar, orange zest, cardamom, and 2 tbsp water 8 minutes until thick; cool completely.",
      "Roll dough to 12x16 inches, spread cranberry jam, roll into a log, slice lengthwise, twist into a braid, and proof 40 minutes in a loaf pan.",
      "Bake at 350°F (175°C) for 38–42 minutes until deep golden; brush immediately with warm orange-sugar glaze."
    ],
    tips: [
      "Chill the rolled dough log 15 minutes before slicing lengthwise for crisp, clean swirls.",
      "Brushing warm syrup onto hot bread keeps slices tender for days."
    ]
  },
  {
    id: 49,
    slug: "salted-pistachio-rosewater-kulfi-pops",
    title: "Salted Pistachio & Rosewater Kulfi Pops",
    category: "Drinks & Desserts",
    categories: ["Drinks & Desserts"],
    featured: false,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 6,
    calories: 240,
    image: "/src/assets/images/recipe_pistachio_kunafa_tiramisu_1796804161500.jpg",
    summary:
      "No-churn caramelized condensed-milk kulfi scented with cardamom, saffron, rosewater, and toasted salted pistachios.",
    ingredients: [
      { amount: 1, unit: "can", item: "14-oz sweetened condensed milk" },
      { amount: 1, unit: "can", item: "12-oz evaporated milk" },
      { amount: 0.75, unit: "cup", item: "heavy cream" },
      { amount: 0.5, unit: "tsp", item: "ground green cardamom" },
      { amount: 0.5, unit: "tsp", item: "culinary rosewater" },
      { amount: 0.33, unit: "cup", item: "roasted salted pistachios, finely chopped" },
      { amount: 1, unit: "pinch", item: "saffron threads" }
    ],
    steps: [
      "Simmer condensed milk, evaporated milk, heavy cream, cardamom, and saffron in a saucepan over medium-low heat for 12 minutes, stirring constantly until slightly thickened.",
      "Cool to room temperature, then stir in rosewater and most of the chopped pistachios.",
      "Pour into popsicle molds with remaining pistachios at the base and freeze 6 hours until firm."
    ],
    tips: [
      "Stir constantly along the bottom of the pan so milk sugars caramelize evenly without scorching.",
      "Run molds under warm water for 5 seconds to release cleanly."
    ]
  },
  {
    id: 50,
    slug: "cardamom-spiced-dark-hot-chocolate",
    title: "Cardamom Spiced Dark Hot Chocolate with Marshmallow Foam",
    category: "Drinks & Desserts",
    categories: ["Drinks & Desserts", "Quick 15-Min", "Trending 2026"],
    featured: false,
    prepTime: "4 min",
    cookTime: "6 min",
    servings: 2,
    calories: 320,
    image: "/src/assets/images/recipe_cardamom_dark_hot_chocolate_1796805451824.jpg",
    summary:
      "Rich 70% dark chocolate melted into whole milk with crushed cardamom and cinnamon, crowned with toasted marshmallow cream.",
    ingredients: [
      { amount: 2, unit: "cups", item: "whole milk (or barista oat milk)" },
      { amount: 4, unit: "oz", item: "70% dark chocolate, finely chopped" },
      { amount: 1, unit: "tbsp", item: "unsweetened cocoa powder" },
      { amount: 0.25, unit: "tsp", item: "ground green cardamom and 1 pinch cinnamon" },
      { amount: 1, unit: "tbsp", item: "maple syrup or brown sugar" },
      { amount: 0.25, unit: "cup", item: "whipped cream or marshmallow fluff cold foam" },
      { amount: 1, unit: "pinch", item: "flaky sea salt" }
    ],
    steps: [
      "Whisk milk, cocoa powder, cardamom, cinnamon, and maple syrup in a saucepan over medium heat until steaming (do not boil).",
      "Remove from heat, add chopped dark chocolate and flaky salt, let sit 1 minute, then whisk briskly until glossy and thick.",
      "Pour into warmed mugs, top with marshmallow cream or whipped foam, and dust with cocoa powder."
    ],
    tips: [
      "Chop chocolate finely and whisk off the heat so cocoa butter stays emulsified and velvety.",
      "A tiny pinch of flaky sea salt sharpens deep dark chocolate flavor."
    ]
  }
];

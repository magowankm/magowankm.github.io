const universalCategories = [
            "All",
            "Mains",
            "Soups, Stews & Saucy Dishes",
            "Vegetables & Sides",
            "Rice & Grains",
            "Breads",
            "Sauces & Add-Ons",
            "Desserts",
            "Drinks"
        ];

        const cuisines = {

            desserts: {
                name: "Desserts",
                description: "Sweet treats, cookies, and bakes made for sharing.",
                categories: ["All", "Desserts"],
                recipes: [
                    {
                        name: "Chewy Pumpkin Dark Chocolate Chunk Cookies",
                        description: "Chewy pumpkin-spiced cookies packed with dark chocolate chunks.",
                        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=900",
                        category: "Desserts",
                        protein: "Vegetarian",
                        method: "Oven",
                        diet: ["Vegetarian"],
                        tags: ["Desserts", "Cookies", "Oven"],
                        href: "recipes/desserts/Chewy-Pumpkin-Dark-Chocolate-Chunk-Cookies.html"
                    }
                ]
            },

            american: {
                name: "American",
                description: "Comfort food, classic favorites, and modern dishes inspired by the diverse flavors of American cooking.",
                categories: universalCategories,
                recipes: [
                    {
                        name: "Crispy Breakfast Potatoes",
                        description: "Make crispy potatoes with smoked paprika, or try the Greek Lemon Oregano Potatoes variation.",
                        href: "recipes/american/Crispy-Breakfast-Potatoes.html",
                        image: "recipes/american/Crispy-Breakfast-Potatoes.jpg",
                        category: "Vegetables & Sides",
                        protein: "Vegetarian",
                        method: "Oven",
                        diet: ["Vegetarian", "Dairy Free"],
                        tags: ["Breakfast", "Vegetarian", "Oven"]
                    },
                    { name: "Steak and Frites", description: "Pan-seared steak with crisp oven-baked fries and a simple garlic-herb finish.", href: "recipes/american/Steak-and-Frites.html", image: "recipes/american/Steak-and-Frites.jpg", category: "Mains", protein: "Beef", method: "Oven", diet: ["Dairy Free"], tags: ["Dinner", "Beef", "Oven"] },
                    { name: "Homemade Chicken Nuggets", description: "Crispy oven-baked homemade chicken nuggets with a seasoned breadcrumb coating.", href: "recipes/american/Homemade-Chicken-Nuggets.html", image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=900", category: "Mains", protein: "Chicken", method: "Oven", diet: ["Dairy Free"], tags: ["Dinner", "Chicken", "Oven"] },
                    {
                        name: "Classic Smash Burger Bowl Beef",
                        description: "Crispy, deeply browned smash-burger beef with garlic, Dijon and Worcestershire, perfect for burger bowls.",
                        category: "Mains",
                        protein: "Beef",
                        method: "Stovetop",
                        diet: [],
                        tags: ["Main", "Beef", "Stovetop", "High Protein", "Dinner"],
                        image: "https://simplestatekitchen.com/assets/images/1779700068334-j0u7m5f4.webp",
                        href: "recipes/american/Classic-Smash-Burger-Bowl-Beef.html"
                    },
                    {
                        name: "Classic Burger",
                        description: "A juicy, flavorful burger with crisp toppings and a toasted bun.",
                        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
                        category: "Mains",
                        protein: "Beef",
                        method: "Grill",
                        diet: [],
                        tags: ["Main", "Beef", "Grill", "High Protein"]
                    },
                    {
                        name: "Mac and Cheese",
                        description: "Creamy, comforting baked pasta with a golden cheese topping.",
                        image: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=900",
                        category: "Mains",
                        protein: "Vegetarian",
                        method: "Oven",
                        diet: ["Vegetarian"],
                        tags: ["Main", "Vegetarian", "Oven"]
                    },
                    {
                        name: "Buttermilk Pancakes",
                        description: "Light, fluffy pancakes made for slow weekend mornings.",
                        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=900",
                        category: "Mains",
                        protein: "Vegetarian",
                        method: "Stovetop",
                        diet: ["Vegetarian"],
                        tags: ["Main", "Breakfast", "Vegetarian", "Stovetop"]
                    }
                ]
            },

            chinese: {
                name: "Chinese",
                description: "Flavorful dishes built around savory sauces, aromatic spices, fresh vegetables, and the rich regional traditions of Chinese cuisine.",
                categories: universalCategories,
                recipes: [
                    { name: "Skillet Ground Chicken Wontons", description: "Crispy-bottomed ground chicken wontons, pan-seared and steamed in one skillet.", href: "recipes/chinese/Skillet-Ground-Chicken-Wontons.html", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=900", category: "Mains", protein: "Chicken", method: "Stovetop", diet: ["Dairy Free"], tags: ["Dinner", "Chicken", "Stovetop"] },
                    { name: "Honey Garlic Chicken", description: "Sticky honey-soy glazed chicken with garlic and ginger, cooked in a skillet.", href: "recipes/chinese/Honey-Garlic-Chicken.html", image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=900", category: "Mains", protein: "Chicken", method: "Stovetop", diet: ["Dairy Free"], tags: ["Dinner", "Chicken", "Stovetop"] },
                    {
                        name: "Fried Rice",
                        description: "Steamed rice, vegetables, and aromatics brought together in a hot wok.",
                        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=900",
                        category: "Rice & Grains",
                        protein: "Vegetarian",
                        method: "Stovetop",
                        diet: ["Vegetarian"],
                        tags: ["Rice & Grains", "Vegetarian", "Stovetop"]
                    }
                ]
            },

            greek: {
                name: "Greek",
                description: "Fresh, bright Mediterranean flavors featuring herbs, grilled proteins, vegetables, grains, and vibrant sauces.",
                categories: universalCategories,
                recipes: [
                    { name: "Greek Beef Bowls", description: "Lemony oregano beef bowls with rice, cucumber, tomatoes, olives and a dairy-free lemon-tahini sauce.", href: "recipes/greek/Greek-Beef-Bowls.html", image: "https://www.lemontreedwelling.com/wp-content/uploads/2025/02/greek-bowls-featured-1-500x500.jpg", category: "Mains", protein: "Beef", method: "Stovetop", diet: ["Dairy Free"], tags: ["Dinner", "High Protein", "Beef", "Stovetop"] },
                    {
                        name: "Greek Salad",
                        description: "Village-style Greek salad with tomatoes, cucumber, Kalamata olives, feta, and an oregano dressing.",
                        href: "recipes/greek/Greek-Salad.html",
                        image: "recipes/greek/Greek-Salad.jpg",
                        category: "Vegetables & Sides",
                        protein: "Vegetarian",
                        method: "No Cook",
                        diet: ["Vegetarian"],
                        tags: ["Vegetables & Sides", "Vegetarian", "No Cook", "Salad"]
                    },
                    {
                        name: "Chicken Souvlaki",
                        description: "Herb-marinated chicken grilled until tender and served with lemon.",
                        image: "recipes/greek/Chicken-Souvlaki.jpg",
                        category: "Mains",
                        protein: "Chicken",
                        method: "Grill",
                        diet: [],
                        tags: ["Main", "Chicken", "Grill", "High Protein"]
                    },
                    {
                        name: "Tzatziki",
                        description: "Cool, creamy yogurt dip with cucumber, garlic, lemon, and herbs.",
                        image: "recipes/greek/Tzatziki.jpg",
                        category: "Sauces & Add-Ons",
                        protein: "Vegetarian",
                        method: "No Cook",
                        diet: ["Vegetarian"],
                        tags: ["Sauces & Add-Ons", "Vegetarian", "No Cook", "Dip"]
                    }
                ]
            },

            indian: {
                name: "Indian",
                description: "Bold and aromatic recipes featuring layered spices, rich sauces, grilled proteins, vegetables, and traditional Indian flavors.",
                categories: universalCategories,
                recipes: [
                    {
                        name: "Beef Keema",
                        description: "Savory ground beef simmered with tomatoes, peas, ginger, garlic, and warming Indian spices.",
                        href: "recipes/indian/Beef-Keema.html",
                        image: "recipes/indian/Beef-Keema.jpg",
                        category: "Mains",
                        protein: "Beef",
                        method: "Stovetop",
                        diet: [],
                        tags: ["Main", "Beef", "Stovetop", "High Protein"]
                    },
                    {
                        name: "Sweet and Spicy Gobi",
                        description: "Tender cauliflower cooked with tomatoes, herbs, and a fragrant spice blend.",
                        href: "recipes/indian/Sweet-and-Spicy-Gobi.html",
                        image: "recipes/indian/Sweet-and-Spicy-Gobi.jpg",
                        category: "Vegetables & Sides",
                        protein: "Vegetarian",
                        method: "Stovetop",
                        diet: ["Vegetarian", "Dairy Free"],
                        tags: ["Vegetables & Sides", "Vegetarian", "Dairy Free", "Stovetop"]
                    },
                    {
                        name: "Tandoori Chicken",
                        description: "Tender and flavorful chicken marinated in a blend of yogurt and spices, then cooked until deeply seasoned and juicy.",
                        href: "recipes/indian/Tandoori-Chicken.html",
                        image: "recipes/indian/Tandoori-Chicken.jpg",
                        category: "Mains",
                        protein: "Chicken",
                        method: "Oven",
                        diet: [],
                        tags: ["Main", "Chicken", "Oven", "High Protein"]
                    },
                    {
                        name: "Coconut Chickpea Curry",
                        description: "A creamy and aromatic curry made with coconut milk, chickpeas, and traditional Indian spices.",
                        href: "recipes/indian/Coconut-Chickpea-Curry.html",
                        image: "recipes/indian/Coconut-Chickpea-Curry.jpg",
                        category: "Soups, Stews & Saucy Dishes",
                        protein: "Vegetarian",
                        method: "Stovetop",
                        diet: ["Vegetarian", "Dairy Free"],
                        tags: ["Soups, Stews & Saucy Dishes", "Vegetarian", "Dairy Free", "Stovetop", "Curry"]
                    },
                    {
                        name: "Garlic Naan",
                        description: "Soft, blistered flatbread finished with garlic and fresh herbs.",
                        href: "recipes/indian/Garlic-Naan.html",
                        image: "recipes/indian/Garlic-Naan.jpg",
                        category: "Breads",
                        protein: "None",
                        method: "Stovetop",
                        diet: [],
                        tags: ["Bread", "Side", "Stovetop"]
                    }
                ]
            },

            italian: {
                name: "Italian",
                description: "Simple, flavorful cooking centered around quality ingredients, fresh herbs, pasta, meats, vegetables, and classic Italian techniques.",
                categories: universalCategories,
                recipes: [
                    { name: "Homemade Baked Ziti", description: "Hearty baked ziti layered with seasoned beef marinara, ricotta, mozzarella and Parmesan. Serves 6.", href: "recipes/italian/Homemade-Baked-Ziti.html", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Baked_Ziti.jpg", category: "Mains", protein: "Beef", method: "Oven", diet: [], tags: ["Italian", "Pasta", "Beef", "Baked"] },
                    { name: "Pasta Fagioli", description: "Comforting Italian-style pasta and bean soup with vegetables, tomatoes and herbs.", href: "recipes/italian/Pasta-Fagioli.html", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pasta_e_fagioli_-_minestra.jpg", category: "Mains", protein: "Beef", method: "Stovetop", diet: ["Dairy Free"], tags: ["Dinner", "Beef", "Stovetop"] },
                    {
                        name: "Spaghetti Carbonara",
                        description: "Silky pasta with egg, cheese, pepper, and crisp cured pork.",
                        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900",
                        category: "Mains",
                        protein: "Pork",
                        method: "Stovetop",
                        diet: [],
                        tags: ["Main", "Pork", "Stovetop", "Pasta"]
                    },
                    {
                        name: "Bolognese",
                        description: "A rich and hearty meat sauce perfect for pasta.",
                        href: "recipes/italian/Bolognese.html",
                        image: "recipes/italian/Bolognese.jpg",
                        category: "Sauces & Add-Ons",
                        protein: "Meat",
                        method: "Stovetop",
                        diet: [],
                        tags: ["Sauces & Add-Ons", "Meat", "Stovetop", "Pasta Sauce"]
                    }
                ]
            },

            japanese: {
                name: "Japanese",
                description: "Balanced and refined dishes emphasizing fresh ingredients, umami-rich flavors, rice, noodles, vegetables, and traditional Japanese techniques.",
                categories: universalCategories,
                recipes: [
                    {
                        name: "Chicken Teriyaki",
                        description: "Tender chicken glazed with a glossy, sweet-savory teriyaki sauce.",
                        image: "recipes/japanese/Chicken-Teriyaki.jpg",
                        category: "Mains",
                        protein: "Chicken",
                        method: "Stovetop",
                        diet: [],
                        tags: ["Main", "Chicken", "Stovetop", "High Protein"]
                    },
                    {
                        name: "Miso Soup",
                        description: "A soothing broth with miso, tofu, seaweed, and fresh scallions.",
                        image: "recipes/japanese/Miso-Soup.jpg",
                        category: "Soups, Stews & Saucy Dishes",
                        protein: "Tofu",
                        method: "Stovetop",
                        diet: [],
                        tags: ["Soups, Stews & Saucy Dishes", "Tofu", "Stovetop", "Soup"]
                    },
                    {
                        name: "Vegetable Sushi",
                        description: "Seasoned rice and crisp vegetables rolled into neat, shareable pieces.",
                        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=900",
                        category: "Mains",
                        protein: "Vegetarian",
                        method: "No Cook",
                        diet: ["Vegetarian"],
                        tags: ["Main", "Vegetarian", "No Cook", "Rice"]
                    }
                ]
            },

            mexican: {
                name: "Mexican",
                description: "Vibrant and bold dishes featuring fresh ingredients, rich sauces, grilled proteins, and traditional Mexican flavors.",
                categories: universalCategories,
                recipes: [
                    { name: "Chicken Enchiladas with Homemade Red Sauce", description: "Baked shredded chicken and black bean enchiladas with homemade smoky red enchilada sauce.", href: "recipes/mexican/Chicken-Enchiladas-Homemade-Sauce.html", image: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=900", category: "Mains", protein: "Chicken", method: "Oven", diet: ["Dairy Free"], tags: ["Dinner", "Chicken", "Oven"] },
                    { name: "Chili Lime Chicken Bowls", description: "Juicy chili-lime chicken served with rice, black beans, corn and fresh avocado.", href: "recipes/mexican/Chili-Lime-Chicken.html", image: "https://www.flirtrecipes.com/img/the7miracle_Close-up_shot_of_individual_serving_of_Chili_Lime_6af964e5-9f9a-4629-8310-dbceb34e4740_0%20%282%29.webp", category: "Mains", protein: "Chicken", method: "Stovetop", diet: ["Dairy Free"], tags: ["Dinner", "High Protein", "Chicken", "Stovetop"] },
                    { name: "Slow Cooker Carne Asada-Style Beef", description: "Citrusy, garlicky slow-cooked beef with cumin and chipotle for tacos or bowls.", href: "recipes/mexican/Slow-Cooker-Carne-Asada.html", image: "https://cdn-aboak.nitrocdn.com/QJsLnWfsWAiuukSIMowyVEHtotvSQZoR/assets/images/optimized/rev-ca18e1d/www.slenderkitchen.com/sites/default/files/styles/body_1500/public/media/slow-cooker-carne-asada-2.jpg", category: "Mains", protein: "Beef", method: "Slow Cooker", diet: ["Dairy Free"], tags: ["Dinner", "High Protein", "Beef", "Slow Cooker"] },
                    { name: "Chicken Tortilla Soup", description: "A hearty, smoky chicken tortilla soup with black beans, corn, fire-roasted tomatoes and lime.", href: "recipes/mexican/Chicken-Tortilla-Soup.html", image: "https://www.oliveandmango.com/images/uploads/2018_11_23_chicken_tortilla_soup_with_salsa_and_homemade_tortillas_4.jpg", category: "Soups, Stews & Saucy Dishes", protein: "Chicken", method: "Stovetop", diet: ["Dairy Free"], tags: ["Dinner", "High Protein", "Chicken", "Stovetop"] },
                    {
                        name: "Black Bean Turkey Nachos with Jalapeño Yogurt",
                        description: "Loaded turkey and black bean nachos with sweet potato, mango and a tangy jalapeño-lime yogurt.",
                        href: "recipes/mexican/Black-Bean-Turkey-Nachos.html",
                        image: "https://s3.us-east-2.amazonaws.com/pfimg1/012/bf/33/bf33e72834865b702c43c789de50ba92_1280m.jpg",
                        category: "Mains",
                        protein: "Turkey",
                        method: "Oven",
                        diet: [],
                        tags: ["Main", "Turkey", "Oven", "High Protein", "Dinner"]
                    },
                    {
                        name: "Honey Chipotle Chicken",
                        description: "Soft tortillas filled with seasoned chicken, fresh toppings, and a squeeze of lime.",
                        href: "recipes/mexican/Honey-Chipotle-Chicken.html",
                        image: "recipes/mexican/Honey-Chipotle-Chicken.jpg",
                        category: "Mains",
                        protein: "Chicken",
                        method: "Oven",
                        diet: [],
                        tags: ["Main", "Chicken", "Oven", "High Protein"]
                    },
                    {
                        name: "Guacamole",
                        description: "Creamy avocado dip with lime, cilantro, and a hint of spice.",
                        href: "recipes/mexican/Guacamole.html",
                        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Guacamole_in_a_bowl_by_Jon_Sullivan_%284_April_2004%29.jpg",
                        category: "Sauces & Add-Ons",
                        protein: "Vegetarian",
                        method: "No Cook",
                        diet: ["Vegetarian", "Dairy Free"],
                        tags: ["Sauces & Add-Ons", "Vegetarian", "Dairy Free", "No Cook", "Dip"]
                    },
                    {
                        name: "Mexican Black Beans",
                        description: "Smoky, creamy black beans simmered with Mexican-inspired spices, garlic, onion, and lime.",
                        href: "recipes/mexican/Mexican-Black-Beans.html",
                        image: "recipes/mexican/Mexican-Black-Beans.jpg",
                        category: "Vegetables & Sides",
                        protein: "Vegetarian",
                        method: "Stovetop",
                        diet: ["Vegetarian", "Dairy Free"],
                        tags: ["Vegetables & Sides", "Vegetarian", "Dairy Free", "Stovetop", "Beans"]
                    }
                ]
            },

            thai: { name: "Thai", description: "Fragrant curries, coconut milk, aromatic herbs and bold Thai-inspired flavors.", categories: universalCategories, recipes: [{ name: "Thai Basil Beef", description: "Savory ground beef stir-fried with garlic, chilies and fresh Thai basil.", href: "recipes/thai/Thai-Basil-Beef.html", image: "recipes/thai/Thai-Basil-Beef.jpg", category: "Mains", protein: "Beef", method: "Stovetop", diet: ["Dairy Free"], tags: ["Dinner", "Beef", "Stovetop"] }, {"name":"Stovetop Thai Red Curry Chicken","description":"Creamy coconut red curry with chicken thighs, bell pepper, green beans, lime, and Thai basil.","href":"recipes/thai/Stovetop-Thai-Red-Curry-Chicken.html","image":"https://teresasrecipes.com/images/4090fc2b-40e0-4d52-b7fd-cb9ba6b9366b.jpg","category":"Mains","protein":"Chicken","method":"Stovetop","diet":["Dairy Free"],"tags":["Dinner","Chicken","Stovetop","Dairy Free"]}] },

            moroccan: {
                name: "Moroccan",
                description: "Warm and aromatic dishes featuring complex spice blends, slow-cooked stews, tagines, and traditional Moroccan flavors.",
                categories: universalCategories,
                recipes: [
                    {
                        name: "Harissa Chicken",
                        description: "Tender chicken slow-cooked with harissa sauce and a blend of aromatic spices.",
                        image: "recipes/moroccan/Harissa-Chicken.jpg",
                        category: "Mains",
                        protein: "Chicken",
                        method: "Slow Cooker",
                        diet: [],
                        tags: ["Main", "Chicken", "Slow Cooker", "High Protein"]
                    }
                ]
            }

        };


window.KS_CUISINES = cuisines;

window.KS_INGREDIENTS = {"recipes/indian/Tandoori-Chicken.html": "1½–2 lb boneless skinless chicken thighs ½ cup plain Greek yogurt 1½ tbsp lemon juice 1 tbsp avocado or olive oil 4 cloves garlic, minced 1 tbsp fresh ginger, grated 2 tsp garam masala 2 tsp paprika 1 tsp ground cumin 1 tsp ground coriander 1 tsp Kashmiri chili powder ¾ tsp turmeric ¼ tsp black pepper 1¼ tsp kosher salt", "recipes/indian/Sweet-and-Spicy-Gobi.html": "1 whole head cauliflower (cut into medium florets) 2 tbsp avocado oil or olive oil 1 small onion (finely chopped) 3–4 cloves garlic (minced) 1 tbsp ginger (fresh, grated) 1–2 tomatoes (finely chopped) or 1/2 cup canned tomatoes Fresh cilantro (for finishing) Fresh lemon juice (for finishing) 1 tsp cumin seeds 1 tsp turmeric 1 tsp coriander powder 1/2 to 1 tsp chili powder 2 tsp sugar Salt (to taste) 1/2 tsp paprika (optional, for color)", "recipes/indian/Coconut-Chickpea-Curry.html": "2 cans (15 oz each) chickpeas, drained and rinsed 1 can (13.5 oz) full-fat coconut milk 1 medium yellow onion, finely diced 3 cloves garlic, minced 1 tbsp fresh ginger, grated (or ginger paste) 1 tbsp tomato paste 1 can (14.5 oz) diced or crushed tomatoes 1 tbsp avocado or olive oil ½–¾ cup water or chicken broth 1–2 tsp brown sugar, optional 1–2 tsp lime or lemon juice Salt to taste Fresh cilantro ½ tsp cumin seeds 1 small cinnamon stick ¼ tsp ground cardamom 1½ tsp ground coriander 1 tsp ground cumin 1 tsp garam masala, plus another 1 tsp to finish ¾ tsp turmeric ½ tsp Kashmiri chili powder or paprika ¼ tsp black pepper", "recipes/indian/Garlic-Naan.html": "2 cups all-purpose flour 1 tsp instant yeast 1 tsp sugar ¾ tsp salt ½ cup unsweetened dairy-free yogurt (omit if desired or for dairy free) ½ tsp baking powder ¾ cup warm water 1½ tbsp olive oil or avocado oil 1 clove garlic, minced, optional 1 tbsp chopped cilantro, optional", "recipes/indian/Beef-Keema.html": "1 lb ground beef (lean) 1 small onion (finely diced) 3 cloves garlic (minced) 1 tbsp ginger (fresh or paste) 1 cup diced tomatoes (fresh or canned) 1/2 to 1 cup frozen peas 2 tbsp olive oil or ghee 1 tsp cumin 1 tsp garam masala 1/2 tsp turmeric 1 tsp coriander (optional but recommended) 1/2 to 1 tsp chili powder (adjust heat) Salt to taste", "recipes/american/Homemade-Chicken-Nuggets.html": "1½ lb boneless skinless chicken breast, cut into bite-size pieces ½ cup all-purpose flour 2 eggs, beaten 1 cup panko breadcrumbs 1 tsp garlic powder 1 tsp onion powder 1 tsp smoked paprika ¾ tsp kosher salt ½ tsp black pepper 2 tbsp olive oil or avocado oil spray Optional: ¼ tsp cayenne", "recipes/american/Steak-and-Frites.html": "2 strip steaks or ribeyes, about 8–12 oz each 1 tbsp avocado oil 1 tsp kosher salt ½ tsp black pepper 2 garlic cloves, smashed 1 tbsp dairy-free butter or olive oil Fresh thyme or rosemary 1½ lb Yukon Gold or russet potatoes 1½ tbsp olive oil ½ tsp garlic powder ½ tsp smoked paprika ¾ tsp kosher salt Fresh parsley, optional", "recipes/american/Crispy-Breakfast-Potatoes.html": "1½ lb Yukon Gold or russet potatoes, cut into ¾-inch cubes ¼ tsp baking soda, for the boiling water Kosher salt, for the boiling water 2 tbsp olive oil Flaky salt, to finish the smoked paprika version 1 tsp smoked paprika 1 tsp garlic powder ¾ tsp onion powder ½ tsp dried oregano ¼ tsp dried thyme ½ tsp black pepper ¾ tsp kosher salt 1½ tsp dried oregano 1 tsp garlic powder ½ tsp onion powder ½ tsp paprika 1 tsp kosher salt ½ tsp black pepper Juice of ½ lemon, to finish", "recipes/american/Classic-Smash-Burger-Bowl-Beef.html": "1 lb ground beef 1 tsp kosher salt (or ¾ tsp fine sea salt) 1 tsp freshly cracked black pepper 1 tsp garlic powder ¾ tsp onion powder ½ tsp smoked paprika 1 tsp Worcestershire sauce 1 tsp Dijon mustard 1 tsp avocado oil, if using lean beef", "recipes/greek/Greek-Salad.html": "3 medium ripe tomatoes, cut into wedges 1 large cucumber, cut into thick half-moons 1 green bell pepper, seeded and thinly sliced ½ small red onion, thinly sliced ½ cup Kalamata olives 5 oz (140 g) feta cheese, in a slab (use feta made with vegetarian rennet if needed) 3 tbsp extra-virgin olive oil 1 tbsp red wine vinegar 1 tsp dried oregano, divided Fine sea salt, to taste", "recipes/greek/Greek-Beef-Bowls.html": "1½ lb lean ground beef 1 tbsp olive oil 3 cloves garlic, minced 2 tsp dried oregano 1 tsp ground cumin 1 tsp smoked paprika 1 tsp kosher salt ½ tsp black pepper Juice of ½ lemon 3 cups cooked rice or quinoa 1 cucumber, diced 1 cup cherry tomatoes, halved ½ small red onion, thinly sliced ½ cup Kalamata olives Chopped parsley Optional pita wedges ¼ cup tahini Juice of 1 lemon 1 small garlic clove, grated 2–4 tbsp water, to thin Pinch of salt", "recipes/mexican/Black-Bean-Turkey-Nachos.html": "2 tbsp olive oil 1 sweet onion, diced 1 small sweet potato, diced 2 garlic cloves, minced 1 lb ground turkey or chicken 1 tsp chipotle chile powder 1 tsp ground cumin Kosher salt and black pepper, to taste ¼ cup chopped cilantro Two 4.5 oz cans chopped green chiles One 14 oz can black beans, rinsed and drained 1 cup shredded pepper jack 1 cup shredded cheddar 1 bag tortilla chips 1 mango, cubed Fresh jalapeño slices, cilantro, avocado and lime wedges to serve 1 cup plain Greek yogurt 1 jalapeño, deseeded and chopped Juice from 1 lime Pinch of kosher salt", "recipes/mexican/Guacamole.html": "3 ripe avocados 1 lime, juiced ¼ cup finely diced red onion 1 small jalapeño, seeded and minced ¼ cup chopped fresh cilantro 1 small Roma tomato, diced (optional) ½ tsp kosher salt, plus more to taste ¼ tsp ground cumin (optional)", "recipes/mexican/Slow-Cooker-Carne-Asada.html": "2–2½ lb beef chuck roast, trimmed Juice of 2 limes Juice of 1 orange 3 cloves garlic, minced 1 tbsp avocado oil 2 tsp ground cumin 1 tsp chili powder 1 tsp smoked paprika 1 tsp dried oregano 1½ tsp kosher salt ½ tsp black pepper 1 small onion, sliced ½ cup low-sodium beef broth ¼ cup chopped cilantro", "recipes/mexican/Chicken-Enchiladas-Homemade-Sauce.html": "1½ lb cooked shredded chicken 8 medium tortillas 1 can (15 oz) black beans, drained ½ small onion, finely diced 1 tsp chili powder 1 tsp ground cumin ½ tsp smoked paprika ½ tsp garlic powder ½ tsp dried oregano ½ cup shredded dairy-free cheese or regular cheese, optional 2 tbsp avocado or olive oil 2 tbsp all-purpose flour 2 tbsp chili powder 1 tsp ground cumin ½ tsp garlic powder ½ tsp dried oregano 2 tbsp tomato paste 2 cups low-sodium chicken broth ½ tsp kosher salt 1 tsp apple cider vinegar", "recipes/mexican/Chili-Lime-Chicken.html": "1½ lb boneless skinless chicken thighs or breasts 2 tbsp avocado or olive oil Juice and zest of 2 limes 2 tsp chili powder 1 tsp ground cumin 1 tsp smoked paprika 1 tsp garlic powder ¾ tsp kosher salt ½ tsp black pepper 1 tsp honey (optional) 3 cups cooked rice 1 can (15 oz) black beans, rinsed 1 cup corn 1 avocado, sliced 1 cup diced tomatoes or pico de gallo Fresh cilantro and lime wedges", "recipes/mexican/Mexican-Black-Beans.html": "1 can (15 oz) black beans, drained and rinsed ½ tbsp avocado oil or olive oil ¼ medium yellow or white onion, finely diced 2 cloves garlic, minced ¼–½ jalapeño, finely diced, optional ⅓ cup chicken broth or water 1½–2 tsp fresh lime juice 1 tbsp chopped cilantro, optional ½ tsp ground cumin ½ tsp chili powder ¼ tsp smoked paprika ¼ tsp dried oregano ⅛ tsp ground coriander ⅛ tsp onion powder Pinch of cayenne, optional ¼ tsp kosher salt, plus more to taste ⅛ tsp black pepper", "recipes/mexican/Chicken-Tortilla-Soup.html": "1½ lb boneless skinless chicken breasts or thighs 1 medium onion, diced 1 bell pepper, diced 4 garlic cloves, minced 1 can (15 oz) black beans, rinsed 1 can (14.5 oz) fire-roasted diced tomatoes 1 can (4 oz) diced green chiles 1 cup corn 4 cups low-sodium chicken broth 2 tbsp tomato paste 1 tbsp olive oil Juice of 1 lime 2 tsp chili powder 2 tsp ground cumin 1 tsp smoked paprika 1 tsp dried oregano 1 tsp kosher salt, or to taste ½ tsp garlic powder ½ tsp onion powder ½ tsp black pepper ¼ tsp cayenne, optional Crispy tortilla strips Diced avocado Fresh cilantro Lime wedges Jalapeño slices, optional", "recipes/mexican/Honey-Chipotle-Chicken.html": "1½ lb boneless, skinless chicken breast, cut into roughly 1-inch cubes 1 tbsp avocado oil or olive oil 1 tsp smoked paprika ¾ tsp garlic powder ½ tsp ground cumin ½ tsp onion powder ¾ tsp kosher salt ¼ tsp black pepper ¼ cup honey 2 chipotle peppers in adobo, finely minced 1½ tbsp adobo sauce from the can 2 tbsp fresh lime juice 1 tbsp soy sauce 2 cloves garlic, finely minced ½ tsp ground cumin ½ tsp smoked paprika 1 tsp apple cider vinegar 1 tsp water", "recipes/desserts/Chewy-Pumpkin-Dark-Chocolate-Chunk-Cookies.html": "⅓ cup pumpkin purée, blotted to remove excess moisture ½ cup dairy-free butter, melted and cooled ¾ cup brown sugar ¼ cup granulated sugar 1 egg yolk 1 tsp vanilla extract 1¾ cups all-purpose flour 1 tsp ground cinnamon 1 tsp pumpkin pie spice ½ tsp baking soda ½ tsp salt ¾ cup dark chocolate chunks (dairy-free if preferred) Optional: flaky sea salt for finishing Blot the pumpkin thoroughly so the cookies stay chewy instead of cakey. Let the melted butter cool before mixing in the egg yolk. Take the cookies out while the centers still look a little soft.", "recipes/chinese/Honey-Garlic-Chicken.html": "1 lb boneless skinless chicken thighs 3 tbsp honey 2 tbsp soy sauce 1–1¼ tsp garlic powder ½ tsp ground ginger 1 tbsp rice vinegar or apple cider vinegar 1 tbsp avocado oil Salt, pepper and paprika, to season Optional: sesame oil, red pepper flakes and green onions", "recipes/chinese/Skillet-Ground-Chicken-Wontons.html": "1 lb ground chicken 30–40 wonton wrappers 3 green onions, finely chopped 3 garlic cloves, minced 1 tbsp fresh grated ginger 2 tbsp soy sauce 1 tbsp sesame oil 1 tbsp rice vinegar ½ tsp kosher salt ½ tsp black pepper 1 egg Optional: 1 tsp honey, finely chopped cabbage or chili crisp 1 tbsp neutral oil ¼ cup water per skillet batch Soy sauce, rice vinegar and chili oil for dipping", "recipes/italian/Bolognese.html": "1 lb ground beef 1 cup diced tomatoes 1 cup beef broth 2 cloves garlic, minced 1 small onion, diced 2 tbsp olive oil 1 tsp dried oregano 1 tsp dried basil Salt and pepper to taste", "recipes/italian/Homemade-Baked-Ziti.html": "12 oz dry ziti or penne 1 lb lean ground beef 24 oz marinara sauce 1 small onion, finely diced 4 garlic cloves, minced 1 tbsp olive oil 2 tsp homemade Italian seasoning (recipe below) ¼ tsp red pepper flakes (optional) Salt and black pepper, to taste ¾ cup ricotta cheese 1½ cups shredded mozzarella ⅓ cup grated Parmesan 1½ tsp dried oregano 1½ tsp dried basil 1 tsp dried parsley ½ tsp dried thyme ¼ tsp dried rosemary, crushed ¼ tsp garlic powder", "recipes/italian/Pasta-Fagioli.html": "1 lb lean ground beef or ground turkey (optional) 1 tbsp olive oil 1 medium onion, diced 2 carrots, diced 2 celery stalks, diced 4 garlic cloves, minced 1 can (28 oz) crushed tomatoes 1 can (15 oz) diced tomatoes 1 can (15 oz) cannellini beans, rinsed 1 can (15 oz) kidney beans, rinsed 4 cups low-sodium chicken or vegetable broth 1 cup small pasta, such as ditalini 2 tsp Italian seasoning 1 tsp dried oregano ½ tsp red pepper flakes, optional Salt and pepper, to taste Fresh parsley or basil", "recipes/thai/Stovetop-Thai-Red-Curry-Chicken.html": "1½ lb boneless, skinless chicken thighs, cut into bite-size pieces 1 tbsp avocado oil or other neutral oil 2–3 tbsp Thai red curry paste (check the label for shrimp paste and other seafood) 2 cloves garlic, minced, or ½ tsp garlic powder 1 tbsp grated fresh ginger 1 can (13.5 oz) full-fat unsweetened coconut milk ½ cup low-sodium chicken broth 1 red bell pepper, sliced 1½ cups green beans, trimmed and halved 1 tbsp low-sodium soy sauce or tamari 1–2 tsp brown sugar 1–2 tbsp fresh lime juice ½ cup loosely packed Thai basil leaves, or a handful of cilantro Cooked jasmine rice, for serving", "recipes/thai/Thai-Basil-Beef.html": "1 lb ground beef 4 garlic cloves, minced 1 shallot, finely sliced 1–2 Thai chilies, finely sliced (to taste) 1 packed cup Thai basil leaves 1 tbsp neutral oil 2 tbsp soy sauce 1 tbsp coconut aminos or additional soy sauce 1 tbsp brown sugar 1 tbsp water 1 tsp rice vinegar Jasmine rice, sliced cucumber and lime to serve Optional: fried eggs"};

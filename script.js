// ---------- Data: array of meal objects ----------
const meals = [
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "https://storage.googleapis.com/uxpilot-auth.appspot.com/c987e47793-062e728ad4ccc343589c.png",
    rating: 4.8, reviews: 234,
    prepTime: 15, cookTime: 20, servings: 4,
    difficulty: "Easy", category: "Italian",
    ingredients: ["400g spaghetti pasta", "150g pancetta, diced", "4 large eggs", "100g grated Parmesan", "2 cloves garlic", "Black pepper and salt"],
    instructions: ["Boil the spaghetti in salted water until al dente.", "Fry the pancetta with the garlic until crispy.", "Whisk the eggs with the Parmesan and plenty of black pepper.", "Toss the hot pasta with the pancetta off the heat.", "Add the egg mixture and stir fast with a splash of pasta water until creamy."],
    nutrition: { calories: "520 kcal", protein: "28g", carbs: "62g", fat: "18g", fiber: "3g", sodium: "680mg" },
    tips: ["Use room temperature eggs for a smoother sauce consistency", "Take the pan off the heat before adding the eggs so they do not scramble"]
  },
  {
    name: "Mixed Grill Kebab Platter",
    description: "Juicy grilled chicken and beef skewers with roasted potatoes and peppers",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80",
    rating: 4.9, reviews: 312,
    prepTime: 30, cookTime: 25, servings: 5,
    difficulty: "Medium", category: "Middle Eastern",
    ingredients: ["500g chicken breast, cubed", "500g beef, cubed", "2 bell peppers", "4 potatoes, sliced", "3 tbsp olive oil", "2 tsp mixed spices", "Garlic yogurt sauce"],
    instructions: ["Marinate the meat with oil, spices and garlic for at least 30 minutes.", "Thread the meat onto skewers.", "Grill the skewers for 10 to 12 minutes, turning often.", "Roast the potatoes and peppers until soft and charred.", "Serve with the garlic yogurt sauce."],
    nutrition: { calories: "610 kcal", protein: "48g", carbs: "32g", fat: "32g", fiber: "5g", sodium: "720mg" },
    tips: ["Soak wooden skewers in water so they do not burn", "Let the meat rest for 5 minutes before serving"]
  },
  {
    name: "Kofta Bites with Fresh Greens",
    description: "Spiced beef kofta served over a bed of arugula",
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=1200&q=80",
    rating: 4.6, reviews: 158,
    prepTime: 15, cookTime: 15, servings: 4,
    difficulty: "Easy", category: "Egyptian",
    ingredients: ["500g minced beef", "1 onion, grated", "Handful of parsley, chopped", "1 tsp cumin", "1 tsp coriander", "Salt and pepper", "Arugula for serving"],
    instructions: ["Mix the beef with the onion, parsley and spices.", "Shape the mixture into small balls.", "Pan-fry for 12 to 15 minutes until browned all over.", "Serve over the arugula with a squeeze of lemon."],
    nutrition: { calories: "380 kcal", protein: "34g", carbs: "6g", fat: "24g", fiber: "2g", sodium: "540mg" },
    tips: ["Grate the onion and squeeze out the liquid so the kofta hold together"]
  },
  {
    name: "Chicken Tikka Masala",
    description: "Tender chicken in a rich, creamy tomato and spice sauce",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1200&q=80",
    rating: 4.7, reviews: 289,
    prepTime: 20, cookTime: 35, servings: 4,
    difficulty: "Medium", category: "Indian",
    ingredients: ["600g chicken thigh, cubed", "1 cup plain yogurt", "2 tbsp tikka masala paste", "1 can crushed tomatoes", "1/2 cup cream", "1 onion, chopped", "Fresh coriander", "Naan bread"],
    instructions: ["Marinate the chicken in yogurt and half the paste for 20 minutes.", "Sear the chicken in a hot pan and set aside.", "Cook the onion, add the rest of the paste and the tomatoes.", "Simmer for 15 minutes, then stir in the cream.", "Return the chicken and cook for 10 more minutes. Serve with naan."],
    nutrition: { calories: "560 kcal", protein: "38g", carbs: "28g", fat: "32g", fiber: "4g", sodium: "810mg" },
    tips: ["Chicken thighs stay juicier than breast in a long simmer", "Finish with a squeeze of lemon to brighten the sauce"]
  },
  {
    name: "Chickpea Power Bowl",
    description: "A colorful vegetarian bowl with chickpeas, avocado and fresh veggies",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&q=80",
    rating: 4.5, reviews: 97,
    prepTime: 15, cookTime: 10, servings: 2,
    difficulty: "Easy", category: "Healthy",
    ingredients: ["1 can chickpeas, drained", "1 avocado", "Cherry tomatoes", "Mixed lettuce", "1 carrot, roasted", "2 tbsp tahini", "Juice of 1 lemon"],
    instructions: ["Roast the carrot and chickpeas with a little oil for 10 minutes.", "Arrange the lettuce, tomatoes and avocado in two bowls.", "Add the chickpeas and carrot.", "Whisk the tahini with the lemon juice and a little water, then drizzle on top."],
    nutrition: { calories: "430 kcal", protein: "15g", carbs: "48g", fat: "22g", fiber: "14g", sodium: "320mg" },
    tips: ["Add a pinch of paprika to the chickpeas before roasting for extra flavor"]
  },
  {
    name: "Roasted Chicken Pizza",
    description: "Crispy homemade pizza topped with chicken, onion and mozzarella",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80",
    rating: 4.8, reviews: 421,
    prepTime: 40, cookTime: 15, servings: 4,
    difficulty: "Hard", category: "Italian",
    ingredients: ["500g pizza dough", "1 cup tomato sauce", "250g mozzarella", "200g cooked chicken, shredded", "1 red onion, sliced", "Fresh parsley"],
    instructions: ["Heat the oven to its highest setting with a tray inside.", "Stretch the dough into a round on a floured surface.", "Spread the sauce and add the cheese, chicken and onion.", "Bake for 12 to 15 minutes until the crust is golden.", "Top with parsley and slice."],
    nutrition: { calories: "690 kcal", protein: "36g", carbs: "78g", fat: "24g", fiber: "5g", sodium: "960mg" },
    tips: ["A very hot oven is the secret to a crispy crust", "Let the dough rest for 10 minutes if it keeps shrinking back"]
  },
  {
    name: "Creamy Tuscan Chicken",
    description: "Pan-seared chicken with peppers in a garlic cream sauce",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=1200&q=80",
    rating: 4.6, reviews: 143,
    prepTime: 10, cookTime: 25, servings: 4,
    difficulty: "Easy", category: "Italian",
    ingredients: ["600g chicken breast, cubed", "2 bell peppers", "3 cloves garlic", "1 cup cream", "1/2 cup grated Parmesan", "Fresh basil", "Olive oil"],
    instructions: ["Sear the chicken in olive oil until golden, then remove.", "Cook the peppers and garlic for 5 minutes.", "Pour in the cream and Parmesan and simmer until thick.", "Return the chicken, cook for 5 minutes and add the basil."],
    nutrition: { calories: "470 kcal", protein: "40g", carbs: "10g", fat: "30g", fiber: "2g", sodium: "620mg" },
    tips: ["Serve over rice or pasta to soak up the sauce"]
  }
];

// ---------- DOM elements ----------
const $ = (id) => document.getElementById(id);
const section = $("recipe-display-section");
const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");
let lastIndex = -1;

// ---------- Random pick (never the same meal twice in a row) ----------
function getRandomMeal() {
  let index;
  do {
    index = Math.floor(Math.random() * meals.length);
  } while (index === lastIndex && meals.length > 1);
  lastIndex = index;
  return meals[index];
}

// ---------- Render ----------
function showTab(name) {
  tabButtons.forEach((btn) => {
    const active = btn.dataset.tab === name;
    btn.classList.toggle("text-orange-600", active);
    btn.classList.toggle("border-orange-600", active);
    btn.classList.toggle("text-gray-500", !active);
    btn.classList.toggle("border-transparent", !active);
  });
  tabContents.forEach((c) => c.classList.toggle("hidden", c.id !== name + "-tab"));
}

function renderIngredients(list) {
  $("ingredients-list").innerHTML = list.map((item, i) => `
    <li class="flex items-start">
      <div class="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5 mr-3 flex-shrink-0">${i + 1}</div>
      <span class="text-gray-700">${item}</span>
    </li>`).join("");
}

function renderInstructions(list) {
  $("instructions-list").innerHTML = list.map((step, i) => `
    <div class="flex items-start">
      <div class="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-xl font-bold mr-4 flex-shrink-0">${i + 1}</div>
      <div class="flex-1 pt-2"><p class="text-gray-700">${step}</p></div>
    </div>`).join("");
}

function renderTips(list) {
  $("tips-list").innerHTML = list.map((tip) => `
    <div class="flex items-start p-4 bg-amber-50 rounded-xl border-l-4 border-amber-400">
      <i class="fa-solid fa-check-circle text-amber-600 text-xl mr-3 mt-1"></i>
      <p class="text-gray-700">${tip}</p>
    </div>`).join("");
}

function displayMeal(meal) {
  $("recipe-image").src = meal.image;
  $("recipe-image").alt = meal.name;
  $("rating-average").textContent = meal.rating;
  $("rating-quantity").textContent = `(${meal.reviews} reviews)`;
  $("prep-time-display").textContent = `${meal.prepTime} min`;
  $("cook-time-display").textContent = `${meal.cookTime} min`;
  $("servings-display").textContent = `${meal.servings} people`;
  $("difficulty-badge").textContent = meal.difficulty;
  $("category-badge").textContent = meal.category;
  $("recipe-name").textContent = meal.name;
  $("recipe-description").textContent = meal.description;

  // difficulty badge colors
  const colors = {
    Easy: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Hard: "bg-red-100 text-red-700"
  };
  $("difficulty-badge").className = `${colors[meal.difficulty]} px-3 py-1 rounded-full text-xs font-semibold`;

  // warning if total time is more than 45 minutes
  const total = meal.prepTime + meal.cookTime;
  $("time-warning").classList.toggle("hidden", total <= 45);

  renderIngredients(meal.ingredients);
  renderInstructions(meal.instructions);
  renderTips(meal.tips);

  $("calories-value").textContent = meal.nutrition.calories;
  $("protein-value").textContent = meal.nutrition.protein;
  $("carbs-value").textContent = meal.nutrition.carbs;
  $("fat-value").textContent = meal.nutrition.fat;
  $("fiber-value").textContent = meal.nutrition.fiber;
  $("sodium-value").textContent = meal.nutrition.sodium;

  showTab("ingredients");
  section.classList.remove("hidden");
  section.classList.remove("fade-in");
  void section.offsetWidth;
  section.classList.add("fade-in");
}

// ---------- Events ----------
tabButtons.forEach((btn) => btn.addEventListener("click", () => showTab(btn.dataset.tab)));
$("try-another-btn").addEventListener("click", () => displayMeal(getRandomMeal()));

// mobile menu
const mobileMenuBtn = $("mobile-menu-btn");
const mobileMenu = $("mobile-menu");
const menuIcon = mobileMenuBtn.querySelector("i");
mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  menuIcon.classList.toggle("fa-bars");
  menuIcon.classList.toggle("fa-xmark");
});

// first meal on load
displayMeal(getRandomMeal());

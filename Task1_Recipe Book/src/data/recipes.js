const recipesData = [
  {
    id: 1,
    name: "Spaghetti Carbonara",
    cuisine: "Italian",
    prepTime: 20,
    difficulty: "Medium",
    image: "/api/placeholder/200/200",
    description: "Creamy pasta dish with eggs, cheese, and pancetta.",
    rating: 4.6,
    ingredients: [
      "200g spaghetti",
      "100g pancetta",
      "2 eggs",
      "50g pecorino cheese",
      "Black pepper"
    ],
    instructions: [
      "Boil pasta in salted water.",
      "Fry pancetta until crispy.",
      "Whisk eggs and cheese.",
      "Combine everything with pasta water.",
      "Serve with black pepper."
    ],
    reviews: [
      { id: 1, user: "HomeChef", comment: "So authentic!", rating: 5 },
      { id: 2, user: "Foodie", comment: "Creamy and delicious.", rating: 4.5 }
    ]
  },
  {
    id: 2,
    name: "Chicken Tikka Masala",
    cuisine: "Indian",
    prepTime: 45,
    difficulty: "Hard",
    image: "/api/placeholder/200/200",
    description: "Roasted marinated chicken in a rich, spiced tomato cream sauce.",
    rating: 4.8,
    ingredients: [
      "500g chicken breast",
      "200ml plain yogurt",
      "400ml tomato sauce",
      "2 tsp garam masala",
      "1 tsp ground cumin",
      "150ml heavy cream",
      "2 cloves garlic",
      "1 tsp ginger paste"
    ],
    instructions: [
      "Marinate chicken in yogurt and spices for at least 2 hours.",
      "Grill or roast the chicken until slightly charred.",
      "Saute garlic and ginger in oil.",
      "Add tomato sauce and spices, simmer 10 minutes.",
      "Stir in cream and add grilled chicken.",
      "Simmer 15 minutes and serve with rice or naan."
    ],
    reviews: [
      { id: 1, user: "SpiceKing", comment: "Restaurant quality at home!", rating: 5 },
      { id: 2, user: "CurryLover", comment: "Best tikka I have made.", rating: 4.8 }
    ]
  },
  {
    id: 3,
    name: "Caesar Salad",
    cuisine: "American",
    prepTime: 15,
    difficulty: "Easy",
    image: "/api/placeholder/200/200",
    description: "Classic salad with crisp romaine, croutons, and Caesar dressing.",
    rating: 4.3,
    ingredients: [
      "1 head romaine lettuce",
      "Homemade or store-bought croutons",
      "50g shaved parmesan",
      "4 tbsp Caesar dressing",
      "Juice of half a lemon"
    ],
    instructions: [
      "Wash and dry romaine lettuce, tear into pieces.",
      "Toss with Caesar dressing until well coated.",
      "Add croutons and parmesan.",
      "Squeeze lemon juice on top.",
      "Serve immediately."
    ],
    reviews: [
      { id: 1, user: "SaladFan", comment: "Fresh and super crispy!", rating: 4 },
      { id: 2, user: "HealthyEater", comment: "Great light meal.", rating: 4.5 }
    ]
  },
  {
    id: 4,
    name: "Beef Tacos",
    cuisine: "Mexican",
    prepTime: 30,
    difficulty: "Easy",
    image: "/api/placeholder/200/200",
    description: "Seasoned ground beef in crispy shells with fresh toppings.",
    rating: 4.5,
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 packet taco seasoning",
      "Shredded lettuce",
      "Diced tomato",
      "Salsa",
      "Sour cream",
      "Shredded cheddar cheese"
    ],
    instructions: [
      "Brown ground beef in a skillet over medium heat.",
      "Drain excess fat.",
      "Add taco seasoning and 80ml water.",
      "Simmer until sauce thickens, about 5 minutes.",
      "Prepare toppings in small bowls.",
      "Fill taco shells with beef and desired toppings."
    ],
    reviews: [
      { id: 1, user: "TacoTuesday", comment: "Perfect for taco night!", rating: 5 },
      { id: 2, user: "MexicanFoodie", comment: "Simple and so good.", rating: 4 }
    ]
  },
  {
    id: 5,
    name: "Chocolate Lava Cake",
    cuisine: "French",
    prepTime: 25,
    difficulty: "Medium",
    image: "/api/placeholder/200/200",
    description: "Decadent chocolate cake with a warm, molten center.",
    rating: 4.9,
    ingredients: [
      "100g dark chocolate",
      "100g unsalted butter",
      "2 whole eggs",
      "2 egg yolks",
      "100g caster sugar",
      "50g plain flour",
      "Butter and cocoa for greasing"
    ],
    instructions: [
      "Preheat oven to 200 degrees Celsius.",
      "Melt chocolate and butter together in a bowl over hot water.",
      "Whisk eggs, yolks, and sugar until pale and thick.",
      "Fold the chocolate mixture into the egg mixture.",
      "Fold in the flour gently.",
      "Grease ramekins, fill with batter, bake 12 minutes.",
      "Invert onto plates and serve immediately."
    ],
    reviews: [
      { id: 1, user: "ChocoLover", comment: "Pure indulgence, perfect center!", rating: 5 },
      { id: 2, user: "DessertQueen", comment: "Followed exactly, came out perfect.", rating: 4.8 }
    ]
  },
  {
    id: 6,
    name: "Vegetable Stir Fry",
    cuisine: "Chinese",
    prepTime: 20,
    difficulty: "Easy",
    image: "/api/placeholder/200/200",
    description: "Quick and healthy stir-fried vegetables with a savory soy glaze.",
    rating: 4.2,
    ingredients: [
      "1 cup broccoli florets",
      "1 red bell pepper, sliced",
      "2 carrots, julienned",
      "3 tbsp soy sauce",
      "1 tbsp sesame oil",
      "2 cloves garlic, minced",
      "1 tsp fresh ginger",
      "1 tbsp cornstarch"
    ],
    instructions: [
      "Prepare all vegetables and set aside.",
      "Mix soy sauce, sesame oil, and cornstarch in a bowl.",
      "Heat wok or large pan over high heat.",
      "Add oil, then garlic and ginger, stir for 30 seconds.",
      "Add vegetables and toss constantly for 4-5 minutes.",
      "Pour sauce over, toss to coat, serve over steamed rice."
    ],
    reviews: [
      { id: 1, user: "VeggieFan", comment: "Excellent for meal prep!", rating: 4 },
      { id: 2, user: "HealthyChef", comment: "Quick, nutritious, and tasty.", rating: 4.5 }
    ]
  }
];

export default recipesData;

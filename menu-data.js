// EDIT HERE: restaurant details. Leave a link as "" until you have the real one.
const RESTAURANT = {
  address: "[Restaurant address]",
  phone: "[Phone number]",
  hours: "[Opening hours]",
  maps: "",       // Google Maps link
  instagram: "",  // full https:// link
  facebook: ""
};

// EDIT HERE: the menu. Each dish: [name, price in NPR, diet, description]
// diet: "veg", "non" or "ask" (confirm with the kitchen before changing "ask")
const MENU = {
  "Ramen & Noodles": [
    ["Tokyo Tonkotsu Ramen", 650, "non", "A rich, creamy pork bone broth with springy noodles. Slurping encouraged."],
    ["Spicy Miso Ramen", 620, "non", "Savoury miso broth with a warming chilli kick."],
    ["Chicken Yakisoba", 540, "non", "Stir fried noodles and chicken in a sweet savoury sauce."],
    ["Vegetable Udon", 480, "ask", "Thick, chewy udon with vegetables in a comforting broth."],
    ["Black Garlic Ramen", 690, "non", "Deep, toasty black garlic gives this bowl its dark swagger."]
  ],
  "Sushi & Rolls": [
    ["California Roll", 550, "non", "A cool, creamy classic roll that is easy to love."],
    ["Spicy Tuna Roll", 650, "non", "Tuna with a lively spicy edge, rolled in rice."],
    ["Salmon Nigiri", 700, "non", "Silky salmon over gently seasoned rice."],
    ["Crispy Prawn Roll", 620, "non", "Crunchy prawn wrapped in soft rice."],
    ["Avocado Cucumber Roll", 420, "veg", "Buttery avocado meets crisp, fresh cucumber."]
  ],
  "Rice Bowls": [
    ["Chicken Katsu Don", 590, "non", "Golden chicken cutlet over hot rice with savoury sauce."],
    ["Teriyaki Chicken Don", 560, "non", "Glossy sweet savoury chicken on a bed of rice."],
    ["Japanese Beef Gyudon", 690, "non", "Tender sliced beef and onion, simmered and spooned over rice."],
    ["Crispy Tofu Don", 480, "ask", "Crunchy tofu, glaze and warm rice in one hearty bowl."],
    ["Ebi Tempura Don", 650, "non", "Light, crisp prawn tempura over rice."]
  ],
  "Street Bites": [
    ["Chicken Gyoza", 420, "non", "Juicy chicken dumplings with crisp golden bottoms."],
    ["Vegetable Gyoza", 350, "veg", "Pan crisped dumplings with a savoury vegetable filling."],
    ["Japanese Chicken Karaage", 490, "non", "Seasoned chicken fried until loud and crunchy."],
    ["Takoyaki", 450, "non", "Hot octopus batter balls with sauce. Mind the first bite."],
    ["Prawn Tempura", 520, "non", "Prawns in an airy, crackling batter."]
  ],
  "Grill & Katsu": [
    ["Chicken Yakitori", 450, "non", "Charred chicken skewers brushed with a savoury glaze."],
    ["Salmon Teriyaki", 850, "non", "Seared salmon with a shiny teriyaki finish."],
    ["Chicken Katsu", 560, "non", "A crisp crumbed cutlet, sliced and ready for dipping."],
    ["Japanese Beef Skewers", 750, "non", "Smoky grilled beef, straight off the skewer."],
    ["Miso Glazed Eggplant", 420, "veg", "Soft roasted eggplant under a caramelised miso glaze."]
  ],
  "Sweet Endings": [
    ["Matcha Mochi", 320, "veg", "Soft, chewy rice cakes with earthy matcha."],
    ["Chocolate Dorayaki", 350, "ask", "Fluffy little pancakes hugging a chocolate centre."],
    ["Matcha Cheesecake", 420, "ask", "Creamy cheesecake with a gentle green tea bite."],
    ["Black Sesame Ice Cream", 300, "ask", "Nutty, toasty and dramatically grey."],
    ["Japanese Matcha Latte", 380, "veg", "Whisked matcha with smooth milk."]
  ]
};

const FAVOURITES = ["Tokyo Tonkotsu Ramen", "Japanese Chicken Karaage", "Salmon Nigiri", "Matcha Cheesecake"];
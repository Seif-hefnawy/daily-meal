const recipes = [
  {
    title: "French Onion Soup",
    img: "./imgs/imgi4.jpg",
    rating: 4.7,
    reviews: 267,
    prepTime: "50 min",
    cookTime: "60 min",
    servings: 4,
    level: "Intermediate",
    cuisine: "Mediterranean",
    ingredients: [
      "4 large onions, thinly sliced",
      "1/2 cup white wine",
      "1 liter beef broth",
      "4 tablespoons butter",
    ],
    instruction: [
      "Melt butter in a large pot and caramelize onions for 40 minutes.",
      "Add white wine and deglaze the pot.",
      "Add beef broth, bay leaves, and thyme. Simmer 20 minutes.",
      "Toast baguette slices.",
      "Top soup with bread and cheese, then broil 3-5 minutes.",
    ],
    ChefsTips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Leftovers freeze well for up to 3 months",
    ],
    nutrition: {
      calories: 380,
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg",
    },
  },

  {
    title: "Chicken Alfredo Pasta",
    rating: 4.8,
    reviews: 421,
    img: "./imgs/cremy.avif",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: 3,
    level: "Easy",
    cuisine: "Italian",
    ingredients: [
      "250g fettuccine pasta",
      "2 chicken breasts, sliced",
      "1 cup heavy cream",
      "1 cup grated parmesan",
      "2 tablespoons butter",
    ],
    instruction: [
      "Cook pasta until al dente.",
      "Sauté chicken until golden.",
      "Melt butter, add cream and parmesan to form sauce.",
      "Mix pasta with sauce and chicken.",
      "Serve hot with parsley.",
    ],
    ChefsTips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Leftovers freeze well for up to 3 months",
    ],
    nutrition: {
      calories: 520,
      protein: "32g",
      carbs: "45g",
      fat: "22g",
      fiber: "3g",
      sodium: "640mg",
    },
  },

  {
    title: "Beef Tacos",
    rating: 4.2,
    reviews: 310,
    img: "./imgs/tacos.jpg",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 4,
    level: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "500g ground beef",
      "1 packet taco seasoning",
      "8 small tortillas",
      "1 cup shredded lettuce",
      "1 cup cheddar cheese",
    ],
    instruction: [
      "Brown beef in a skillet.",
      "Add taco seasoning and water; let simmer.",
      "Warm tortillas.",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Serve immediately.",
    ],
    ChefsTips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Leftovers freeze well for up to 3 months",
    ],
    nutrition: {
      calories: 290,
      protein: "20g",
      carbs: "28g",
      fat: "12g",
      fiber: "2g",
      sodium: "760mg",
    },
  },

  {
    title: "Vegetable Stir Fry",
    rating: 4.6,
    reviews: 189,
    img: "./imgs/salad.jpg",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: 2,
    level: "Easy",
    cuisine: "Asian",
    ingredients: [
      "1 bell pepper, sliced",
      "1 carrot, sliced",
      "1 broccoli head, chopped",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil",
    ],
    instruction: [
      "Heat oil in a wok.",
      "Add garlic then vegetables; stir fry 5 minutes.",
      "Add soy sauce and sesame oil.",
      "Cook another 2 minutes.",
      "Serve over rice or noodles.",
    ],
    ChefsTips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Leftovers freeze well for up to 3 months",
    ],
    nutrition: {
      calories: 210,
      protein: "8g",
      carbs: "32g",
      fat: "6g",
      fiber: "5g",
      sodium: "540mg",
    },
  },

  {
    title: "Margherita Pizza",
    rating: 4.9,
    reviews: 502,
    img: "./imgs/pizza.avif",
    prepTime: "25 min",
    cookTime: "15 min",
    servings: 2,
    level: "Intermediate",
    cuisine: "Italian",
    ingredients: [
      "1 pizza dough",
      "1/2 cup tomato sauce",
      "200g fresh mozzarella",
      "Fresh basil leaves",
      "1 tablespoon olive oil",
    ],
    instruction: [
      "Spread pizza dough on a tray.",
      "Add tomato sauce evenly.",
      "Place mozzarella slices and basil.",
      "Bake at high heat for 12–15 minutes.",
      "Drizzle olive oil before serving.",
    ],
    ChefsTips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Leftovers freeze well for up to 3 months",
    ],
    nutrition: {
      calories: 430,
      protein: "19g",
      carbs: "50g",
      fat: "14g",
      fiber: "3g",
      sodium: "720mg",
    },
  },

  {
    title: "BBQ Pulled Pork",
    rating: 4.6,
    reviews: 421,
    img: "./imgs/imgi1.jpg",
    prepTime: "50 min",
    cookTime: "240 min",
    servings: 4,
    level: "Easy",
    cuisine: "American",
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
    ],
    instruction: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
      "Serve on toasted buns with coleslaw on top.",
    ],
    ChefsTips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Leftovers freeze well for up to 3 months",
    ],
    nutrition: {
      calories: "620",
      protein: "48",
      carbs: "22g",
      fat: "52g",
      fiber: "3g",
      sodium: "1180mg",
    },
  },
];

//   console.log(newValue);

var oldValue;
var newValue;

function changeRecipes() {
  var newValue = Math.floor(Math.random() * recipes.length);

  while (newValue == oldValue) {
    newValue = Math.floor(Math.random() * recipes.length);
  }

  oldValue = newValue;
  

  var ingredients = "";

  for (var i = 0; i < recipes[newValue].ingredients.length; i++) {

    ingredients += `<div class="d-flex">
                      <div class="circle mt-3">
                        <span>${i+1}</span>
                      </div>
                      <ul class="pt-3 ps-2"><li>${recipes[newValue].ingredients[i]}</li></ul>
                    </div>`;

  }
  var instruction = "";

  for (var i = 0; i < recipes[newValue].instruction.length; i++) {

    instruction += `<div class="d-flex">
                      <div class="mrb3 ms-2 mt-3">
                        <span>${i+1}</span>
                      </div>
                      <ul class="pt-3 ps-3 m-0"><li>${recipes[newValue].instruction[i]}</li></ul>
                    </div>`;

  }

  document.getElementById("demo").innerHTML = `<div class="row sec-content">
          <div class="col-md-5 p-0">
            <div class="img h-100 position-relative">
              <img class="w-100 h-100 object-fit-cover"
                src="${recipes[newValue].img}" alt>
              <div
                class="position-absolute p-2 bottom-0 bg-white start-50 translate-middle-x mb-5 w-75 rounded-4 py-3">
                <div class="d-flex justify-content-around align-items-center">
                  <div class=" text-center">
                    <span><i class="fs-2 fa-solid fa-clock"
                        style="color: #f9a734;"></i></span>
                    <p class="m-0">Prep Time</p>
                    <p class="fw-bold m-0">${recipes[newValue].prepTime}</p>
                  </div>
                  <div class=" text-center">
                    <span><i class="fs-2 fa-solid fa-fire-burner"
                        style="color: #f51414;"></i></span>
                    <p class="m-0">Cook Time</p>
                    <p class="fw-bold m-0">${recipes[newValue].cookTime}</p>
                  </div>
                  <div class=" text-center">
                    <span><i class="fs-2 fa-solid fa-users"
                        style="color: #74C0FC;"></i></span>
                    <p class="m-0">Servings</p>
                    <p class="fw-bold m-0">${recipes[newValue].servings}</p>
                  </div>

                </div>

              </div>
              <div
                class="position-absolute top-0 start-0 m-4 bg-white p-0 d-flex rounded-5">

                <i style="color: rgb(242, 183, 8);"
                  class="fa-solid fa-star p-2 me-2"></i>
                <span class="fs-5 fw-bold">4.6</span>
                <p class="fs-6 mt-1 ms-2 mb-2 me-1">${recipes[newValue].rating}</p>
              </div>

            </div>
          </div>
          <div class="col-md-7  p-5 right-content h-100 overflow-y-auto">
            <div>
              <div class="d-flex gap-3">
                <span class="span1 px-3 rounded-5">${recipes[newValue].level}</span>
                <span class="span2 px-3 rounded-5">${recipes[newValue].cuisine}</span>

              </div>
              <div class="my-3">
                <h1 class="fw-bold">${recipes[newValue].title}</h1>
                <p class="text-muted fs-5">Slow-cooked tender pork in smoky
                  barbecue sauce</p>
              </div>
              <div class="border-me bg-danger bg-opacity-10 ${recipes[newValue].prepTime>=45?"d-flex":"d-none"} rounded-3 p-2 my-3 ">

                <h5 class="red1 ">Extended Preparation Time</h5>
                <p class="red2">This recipe requires more than 45 minutes to
                  prepare. Plan accordingly!</p>
              </div>

              <ul
                class="nav nav-underline mb-3 justify-content-center justify-content-around fw-bolder "
                id="pills-tab" role="tablist">
                <li class="nav-item" role="presentation">
                  <button class="nav-link active px-3 text-muted "
                    id="pills-home-tab"
                    data-bs-toggle="pill" data-bs-target="#pills-home"
                    type="button" role="tab" aria-controls="pills-home"
                    aria-selected="true"><i class="fa-solid fa-list-check"></i>
                    Ingredients</button>
                </li>
                <li class="nav-item" role="presentation">
                  <button class="nav-link text-muted  px-3"
                    id="pills-profile-tab"
                    data-bs-toggle="pill" data-bs-target="#pills-profile"
                    type="button" role="tab" aria-controls="pills-profile"
                    aria-selected="false"><i
                      class="fa-solid fa-book-open"></i>Instructions</button>
                </li>
                <li class="nav-item" role="presentation">
                  <button class="nav-link text-muted  px-3"
                    id="pills-contact-tab"
                    data-bs-toggle="pill" data-bs-target="#pills-contact"
                    type="button" role="tab" aria-controls="pills-contact"
                    aria-selected="false"><i
                      class="fa-solid fa-chart-pie"></i>Nutrition</button>
                </li>
                <li class="nav-item" role="presentation">
                  <button class="nav-link text-muted  px-3"
                    id="pills-chiefs-tab"
                    data-bs-toggle="pill" data-bs-target="#pills-chiefs"
                    type="button" role="tab" aria-controls="pills-chiefs"
                    aria-selected="false"><i
                      class="fa-solid fa-lightbulb"></i>Chef's Tips</button>
                </li>

              </ul>
              <hr>
              <div class="tab-content" id="pills-tabContent">

                <div class="tab-pane fade show active" id="pills-home"
                  role="tabpanel" aria-labelledby="pills-home-tab"
                  tabindex="0">
                  <div class="nav-cont">

                    <div class="d-flex">
                      <div class=" mt-3">
                        
                      </div>
                      <ul class="pt-3 ps-2"><li>${ingredients}<li></ul>
                    </div>
                    

                  </div>
                </div>

                <div class="tab-pane fade" id="pills-profile" role="tabpanel"
                  aria-labelledby="pills-profile-tab" tabindex="0">
                  <div class="nav-cont2">

                   <div class="d-flex">
                      <div class=" ms-2 mt-3">
                        
                      </div>
                      <ul class="pt-3 ps-3 m-0"><li>${instruction}</li></ul>
                    </div>

                    

                  </div>

                </div>

                <div class="tab-pane fade" id="pills-contact" role="tabpanel"
                  aria-labelledby="pills-contact-tab" tabindex="0">

                  <div class="nav-cont3">
                    <div class="d-flex">

                      <div class="box py-3 px-1 d-flex">
                        <div class="box-icon ms-3">
                          <i class="fa-solid fa-fire"
                            style="color: #df0c0c;"></i>
                        </div>
                        <span class=" pt-2  me-5">Calories</span>

                        <h3 class="text-end ms-5 me-2 fs-5 pt-2">620 kcal</h3>

                      </div>
                      <div class="ms-3 box py-3 px-1 d-flex">
                        <div class="box-icon2 ms-3">
                          <i class="fa-solid fa-dumbbell"
                            style="color: #1264f3;"></i>
                        </div>
                        <span class=" pt-2  me-5">Protein</span>

                        <h3 class="text-end ms-5 me-4 fs-4 pt-2">48g</h3>

                      </div>

                    </div>
                    <div class="d-flex mt-3">

                      <div class="box py-3 px-1 d-flex">
                        <div class="box-icon3 ms-2">
                          <i class="fa-solid fa-wheat-awn"
                            style="color: #d16d42;"></i>
                        </div>
                        <span class=" pt-2  me-5">Carbohydrates</span>

                        <h3 class="text-end ms-5 me-2 fs-5 pt-2">52g</h3>

                      </div>
                      <div class="ms-3 box py-3 px-1 d-flex">
                        <div class="box-icon4 ms-3">
                          <i class="fa-solid fa-droplet"
                            style="color: #d92c00;"></i>
                        </div>
                        <span class=" pt-2  me-5"> Fat</span>

                        <h3 class="text-end ms-5 me-4 fs-4 pt-2 tt">22g</h3>

                      </div>

                    </div>
                    <div class="d-flex mt-3">

                      <div class="box py-3 px-1 d-flex ">
                        <div class="box-icon5 ms-2 ">
                          <i class="fa-solid fa-seedling"
                            style="color: #00cc3a;"></i>
                        </div>
                        <span class=" pt-2  me-5 ">Fiber</span>

                        <h3 class="text-end ms-5 me-2 fs-5 pt-2 ttt">3g</h3>

                      </div>
                      <div class="ms-3 box py-3 px-1 d-flex">
                        <div class="box-icon6 ms-3 ">
                          <i class="fa-solid fa-cube"
                            style="color: #ed50ac;"></i>
                        </div>
                        <span class=" pt-2  me-5 ">Sodium</span>

                        <h3 class="text-end ms-1 me-4 fs-4 pt-2 ">1180mg</h3>

                      </div>

                    </div>

                  </div>

                </div>

                <div class="tab-pane fade" id="pills-chiefs" role="tabpanel"
                  aria-labelledby="pills-chiefs-tab" tabindex="0">

                  <div class="nav-cont4">

                    <div class="d-flex box4 py-2 ">
                      <div class="circle2 mt-3">
                        <span><i class="fa-solid fa-check"></i></span>
                      </div>
                      <ul class="pt-3 ps-2">Use pork shoulder for best results - it stays moist</ul>
                    </div>
                    <div class="d-flex box4 mt-3 py-2 ">
                      <div class="circle2 mt-3">
                        <span><i class="fa-solid fa-check"></i></span>
                      </div>
                      <ul class="pt-3 ps-2">Let pork rest before shredding for juicier meat</ul>
                    </div>
                    <div class="d-flex box4 mt-3 py-2 ">
                      <div class="circle2 mt-3">
                        <span><i class="fa-solid fa-check"></i></span>
                      </div>
                      <ul class="pt-3 ps-2">Make your own BBQ sauce for better flavor</ul>
                    </div>
                    <div class="d-flex box4 mt-3 py-2 ">
                      <div class="circle2 mt-3">
                        <span><i class="fa-solid fa-check"></i></span>
                      </div>
                      <ul class="pt-3 ps-2">Leftovers freeze well for up to 3 months</ul>
                    </div>

                  </div>

                
                
                
                
                </div>

              </div>

            </div>
            <button onclick="changeRecipes()" class="mt-3 my-btn"> Try Another Recipe</button>

          </div>

        </div>`;
}

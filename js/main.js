const tryBtn = document.getElementById("try-another-btn");
const recipeContent = document.getElementById("recipe-content");
var recipes =[
    {
        name:"Shrimp Pasta",
        description:"Succulent, pan-seared shrimp tossed with al dente linguine in a rich,",
        image:"./images/shrimp pasta.png",
        imgAlt:"Honey Garlic shrimp",
        prepTime: "10 min",
        cookTime: "20 min",
        serving:"4 people",
        difficulty:"Intermediate",
        nation:"Italian",
        ingredients:[
                     "350g linguine or fettuccine pasta",
                     "450g large shrimp, peeled and deveined",
                     "3 tbsp unsalted butter & 1 tbsp olive oil",
                     "4 cloves garlic, minced",
                     "1 cup heavy cream",
                     "¾ cup freshly grated Parmesan cheese",
                     "½ tsp red pepper flakes, salt, and black pepper",
                     "Juice of ½ lemon and fresh chopped parsley for garnish",
                     
        ],
        instructions:[
                     "Boil pasta in salted water until al dente; reserve ½ cup of pasta water before draining.",
                     "Season shrimp with salt and pepper. Sear in olive oil and 1 tbsp butter over medium-high heat for 1–2 minutes per side until pink, then remove.",
                     "Lower heat, melt remaining butter, and sauté garlic and red pepper flakes for 30 seconds.",
                     "Pour in heavy cream and simmer gently for 3 minutes. Whisk in Parmesan cheese until smooth.",
                     "Toss pasta and shrimp into the sauce, adding reserved pasta water as needed for silkiness. Finish with lemon juice and parsley.",
                     

        ],
        nutrition:{
            Calories:"320kcal",
            Protein:"34g",
            Carb:"18g",
            Fat:"12g",
            Fiber:"5g",
            Sodium:"840mg"
        },
        tips:[
            "Do not overcook the shrimp",
            "pull them off the heat the exact second they curl into a 'C' shape; an 'O'",
            "shape means they are overdone and rubbery.",
            "Always grate your own Parmesan so it melts smoothly without clumping."

        ]
        
    }
    ,
     {
        name:"Cheeseburger Classic",
        description:"A juicy, well-seasoned beef patty topped with gooey melted cheddar",
        image:"./images/cheese burgar.png",
        imgAlt:"cheese burgar recipe",
        prepTime:"10 min",
        cookTime:"10 min",
        serving:"3 people",
        difficulty:"Easy",
        nation:"United States",
        ingredients:[
                     "500g ground beef (80/20 lean-to-fat ratio), divided into 2 or 3 patties",
                     "3 slices sharp cheddar cheese",
                     "3 brioche burger buns, sliced and toasted",
                     "Salt, freshly cracked black pepper, and ½ tsp garlic powder",
                     "1 tbsp oil or butter for searing",
                     "Toppings: crisp lettuce leaves, tomato slices, dill pickle slices, and burger sauce (mayo, ketchup, and a splash of mustard)"
                    
        ],
        instructions:[
                     "Gently shape the ground beef into patties slightly wider than the buns without overworking the meat; press a shallow dimple in the center of each patty.",
                     "Heat a cast-iron skillet or grill pan over high heat until smoking hot.",
                     "Season patties generously with salt, pepper, and garlic powder, then sear for 3–4 minutes on the first side until a dark crust forms.",
                     "Flip the patties, immediately place a slice of cheese on each, and cook for another 2–3 minutes until melted and cooked to your preferred doneness.",
                     "Toast the buns lightly, spread with burger sauce, layer lettuce, tomato, and pickles, and add the cheeseburger patties.",
                     

        ],
        nutrition:{
            Calories:"590kcal",
            Protein:"32g",
            Carb:"34g",
            Fat:"36g",
            Fiber:"5g",
            Sodium:"80mg"
        },
        tips:[
            "Avoid pressing down on the patties",
            "with a spatula while they cook—doing so squeezes out",
            "the flavorful juices and makes the burger dry.",
        ]
        
    },
     {
        name:"Pan-Seared Salmon Fillet",
        description:"Tender, flaky salmon fillets seared to a crisp golden crust and finished",
        image:"./images/salmon fillet.png",
        imgAlt:"Salmon Fillet",
        prepTime:"8 min",
        cookTime:"10 min",
        serving:"2 people",
        difficulty:"Easy",
        nation:"Nordic",
        ingredients:[
                     "2 salmon fillets (about 170g each), skin-on",
                     "1 tbsp olive oil + 2 tbsp unsalted butter",
                     "2 cloves garlic, minced",
                     "1 tbsp fresh lemon juice + lemon slices for serving",
                     "1 tbsp chopped fresh dill or parsley",
                     "1 bunch asparagus, woody ends trimmed",
                     "Salt and black pepper to taste",
                     
        ],
        instructions:[
                     "Pat the salmon fillets completely dry with paper towels and season both sides with salt and pepper.",
                     "Heat olive oil in a skillet over medium-high heat. Place salmon skin-side down and press gently for 10 seconds so the skin lies flat; cook for 4–5 minutes until crispy.",
                     "Flip and cook the flesh side for 2–3 minutes until just opaque inside, then transfer to plates.",
                     "Lower heat, add butter, garlic, lemon juice, and herbs to the pan, swirl for 30 seconds until foamy, and spoon over the salmon and cooked asparagus.",
                     

        ],
        nutrition:{
            Calories:"510kcal",
            Protein:"38g",
            Carb:"7g",
            Fat:"36g",
            Fiber:"3g",
            Sodium:"90mg"
        },
        tips:[
            "Score the salmon skin lightly with a sharp knife",
            "(cutting only through the skin, not the flesh)",
            "before cooking so it crisps evenly without curling up.",
           

        ]
        
    },
     {
        name:"Seafood Pizza",
        description:"A crisp, chewy pizza crust topped with savory tomato sauce, melted",
        image:"./images/pizza sea food.png",
        imgAlt:"delicious seafood pizza",
        prepTime:"20 min",
        cookTime:"35 min",
        serving:"4 people",
        difficulty:"Medium",
        nation:"Italian",
        ingredients:[
                     "1 ball (about 300g) pizza dough, stretched into a 12-inch round",
                     "½ cup crushed tomato pizza sauce",
                     "1 cup shredded low-moisture mozzarella cheese",
                     "150g mixed seafood (peeled shrimp, calamari rings, and cleaned mussels/clams), patted dry",
                     "1 tbsp olive oil, 2 cloves garlic (finely minced), and a pinch of oregano",
                     "Fresh chopped parsley and lemon wedges for serving",
                    
        ],
        instructions:[
                     "Preheat your oven as high as possible (ideally 230–250°C / 450–480°F) with a baking sheet or pizza stone inside.",
                     "Toss the seafood with olive oil, minced garlic, oregano, salt, and pepper.",
                     "Stretch the dough onto parchment paper, spread a thin layer of tomato sauce, and sprinkle with mozzarella.",
                     "Arrange the seafood evenly over the cheese and bake for 10–14 minutes until the crust is golden and bubbly and the seafood is just cooked through.",
                     "Garnish with fresh parsley and serve with a squeeze of lemon juice.",
                    

        ],
        nutrition:{
            Calories:"640kcal",
            Protein:"35g",
            Carb:"68g",
            Fat:"42g",
            Fiber:"9g",
            Sodium:"40mg"
        },
        tips:[
            "Pat the seafood very dry and don't overload the pizza",
            "with heavy wet sauce or too much cheese",
            "excess moisture can make the center of the crust soggy.",
          
        ]
        
    },
     
]
var oldValue;
function loadRandomRecipe(){
    var random = Math.floor(Math.random() * recipes.length);
    while(recipes.length > 1 && random == oldValue){
        random = Math.floor(Math.random() * recipes.length);     
    }
    oldValue = random;
    console.log(random);



var itemsIngredients = "";
for(let i = 0 ; i < recipes[random].ingredients.length ; i++){
    itemsIngredients += `
        <li class="d-flex align-items-start">
        <div class="small-list-circles rounded-circle d-flex justify-content-center align-items-center flex-shrink-0">
          ${i+1}
                          
        </div>
        
      <span class="list-span">${recipes[random].ingredients[i]}</span>
     </li>           

    `;

}

var itemsInstructions = "";
for(let i = 0 ; i < recipes[random].instructions.length ; i++){
    itemsInstructions += `
      <div class="d-flex align-items-start">
              <div class="numbered-list d-flex justify-content-center align-items-center fw-bold flex-shrink-0 text-white">
                           ${i+1}                        
            </div>
              <div class="list-lines flex-1 pt-2">
                  <div>${recipes[random].instructions[i]}</div>
                </div>
            </div>


    `;
}

var itemsTips = "";
for(let i = 0 ; i < recipes[random].tips.length ; i++){
    itemsTips += `
                    <div class="tips-item d-flex align-items-start p-4">
                       <i class="fa-solid fa-circle-check"></i>
                       <p>${recipes[random].tips[i]}</p>

                     </div>
                    

    `;
}



 var totalTime = parseInt(recipes[random].prepTime) + parseInt(recipes[random].cookTime);
var warningClass = totalTime >= 45 ? "d-flex" : "d-none";

     recipeContent.innerHTML= `
     
            <div id="image" class="position-relative">
               <img src="${recipes[random].image}" class="w-100 h-100"  alt="${recipes[random].imgAlt}">
               <div class="reviews position-absolute bg-white rounded-pill">
                 <div class="d-flex align-items-center gap-2">
                   <i class="fa-solid fa-star star-icon"></i>
                   <span id="rating-average">4.9</span>
                   <span id="rating-quantity">(187 reviews)</span>

                 </div>
               </div>
               <div class="cook-recepie-content position-absolute">
                <div class="recipe-time-component gap-4 text-center">
                    <div>
                      <i class="fa-solid fa-clock mb-2"></i>
                      <p class="prep-time-text">Prep Time</p>
                      <p class="minutes fw-bold">${recipes[random].prepTime}</p>
                   </div> 
                   <div>
                     <i class="fa-solid fa-fire-burner mb-2"></i>
                     <p class="cook-time-info">Cook Time</p>
                    <p class="fw-bold" id="cook-time-display">${recipes[random].cookTime}</p>

                   </div>
                   <div>
                   <i class="fa-solid fa-users mb-2"></i>
                   <p class="serving">Servings</p>
                   <p class="fw-bold" id="servings-display">${recipes[random].serving}</p>
                 </div>

                </div>

               </div>
            </div>
            <div class="recipe-components overflow-y-auto">
             <div class="recipe-info d-flex gap-5 align-items-start justify-content-between">
               <div>
                 <div class="d-flex align-items-center mb-3 gap-3">
                   <span class="rounded-pill" id="difficulty-badge">${recipes[random].difficulty}</span>
                   <span id="category-badge" class="rounded-pill">${recipes[random].nation}</span>

                 </div>
                 <h3 id="recipe-name" class="mb-2 fw-bold">${recipes[random].name}</h3>
                 <p id="recipe-description">${recipes[random].description}</p>
               </div>
               <div class="media-icons d-flex order-1 align-self-md-center order-md-0 align-self-end">
                <button class="btn-mark d-flex justify-content-center align-items-center"><i class="fa-solid fa-bookmark"></i></button>
                <button class="btn-share d-flex justify-content-center align-items-center"><i class="fa-solid fa-share-nodes"></i></button>
               </div>
              
             </div>
             <div id="time-warning" class="${warningClass}">
               <div class="d-flex align-items-center">
                  <i class="fa-solid fa-triangle-exclamation fs-5"></i>
                  <div>
                   <p class="prep-time-badge">
                     Extended Preparation Time
                   </p>
                   <p class="desc-recipe">
                     This recipe requires more than 45 minutes to prepare. Plan
                     accordingly!
                   </p>
                  </div>
               </div>

            </div>
            <ul class="nav nav-tabs" id="myTab" role="tablist">
                 <li class="nav-item col-3 col-md-3" role="presentation">
                   <button class="nav-link active text-truncate" id="ingredients-tab" data-bs-toggle="tab" data-bs-target="#ingredients-tab-pane" type="button" role="tab" aria-controls="ingredients-tab-pane" aria-selected="true">
                    <i class="fa-solid fa-list-check flex-shrink-0"></i>  
                    <span class="text-truncate">Ingredients</span></button>
                 </li>
                 <li class="nav-item col-3 col-md-3" role="presentation">
                   <button class="nav-link text-truncate" id="instructions-tab" data-bs-toggle="tab" data-bs-target="#instructions-tab-pane" type="button" role="tab" aria-controls="instructions-tab-pane" aria-selected="false">
                   <i class="fa-solid fa-book-open flex-shrink-0"></i>  
                   <span class="text-truncate">Instructions</span>
                   </button>
                 </li>
                 <li class="nav-item col-3 col-md-3" role="presentation">
                   <button class="nav-link text-truncate" id="nutrition-tab" data-bs-toggle="tab" data-bs-target="#nutrition-tab-pane" type="button" role="tab" aria-controls="nutrition-tab-pane" aria-selected="false">
                     <i class="fa-solid fa-chart-pie flex-shrink-0"></i>
                     <span class="text-truncate">Nutrition</span>
                   </button>
                 </li>
                  <li class="nav-item col-3 col-md-3" role="presentation">
                  <button class="nav-link text-truncate" id="tips-tab" data-bs-toggle="tab" data-bs-target="#tips-tab-pane" type="button" role="tab" aria-controls="tips-tab-pane" aria-selected="false">
                     <i class="fa-solid fa-lightbulb"></i>
                     <span class="text-truncate">Chef's Tips</span>
                   </button>
                 </li>
               
              </ul>
                <div class="tab-content" id="myTabContent">
                 <div class="tab-pane fade show active" id="ingredients-tab-pane" role="tabpanel" aria-labelledby="ingredients-tab" tabindex="0">
                   <div class="igredient-text">
                     <ul id="ingredients-list">
                       ${itemsIngredients}
                     </ul>
                   </div>
                 </div>
                 <div class="tab-pane fade" id="instructions-tab-pane" role="tabpanel" aria-labelledby="instructions-tab" tabindex="0">
                   <div class="instuction-text">
                     <div id="instructions-list">
                       ${itemsInstructions}

                     </div>

                   </div>
                 </div>
                 <div class="tab-pane fade" id="nutrition-tab-pane" role="tabpanel" aria-labelledby="nutrition-tab" tabindex="0">
                   <div class="nutrition-text">
                     <div class="nutritions">
                       <div class="nutri-items d-flex align-items-center justify-content-between p-4">
                          <div class="d-flex align-items-center">
                            <div class="calories-item d-flex justify-content-center align-items-center">
                              <i class="fa-solid fa-fire"></i>

                             </div>
                             <span class="calory-text text-gray-700 font-medium text-xs md:text-base">Calories</span>

                           </div>
                           <span class="span-kcal text-base md:text-xl font-bold text-gray-900">${recipes[random].nutrition.Calories}</span>
                        </div>
                        <div class="nutri-items d-flex align-items-center justify-content-between p-4">
                         <div class="d-flex align-items-center">
                             <div class="protein-item d-flex justify-content-center align-items-center">
                               <i class="fa-solid fa-dumbbell"></i>

                             </div>
                             <span class="calory-text text-gray-700 font-medium text-xs md:text-base">Protein</span>

                           </div>
                           <span class="span-kcal text-base md:text-xl font-bold text-gray-900">${recipes[random].nutrition.Protein}</span>
                        </div>

                        <div class="nutri-items d-flex align-items-center justify-content-between p-4">
                         <div class="d-flex align-items-center">
                             <div class="carb-item d-flex justify-content-center align-items-center">
                               <i class="fa-solid fa-wheat-awn"></i>

                             </div>
                             <span class="calory-text text-gray-700 font-medium text-xs md:text-base">Carb</span>

                          </div>
                           <span class="span-kcal text-base md:text-xl font-bold text-gray-900">${recipes[random].nutrition.Carb}</span>

                       </div>
                      <div class="nutri-items d-flex align-items-center justify-content-between p-4">
                       <div class="d-flex align-items-center">
                            <div class="fat-item d-flex justify-content-center align-items-center">
                              <i class="fa-solid fa-droplet"></i>

                             </div>
                             <span class="calory-text text-gray-700 font-medium text-xs md:text-base">Fat</span>

                           </div>
                           <span class="span-kcal text-base md:text-xl font-bold text-gray-900">${recipes[random].nutrition.Fat}</span>

                        </div>
                        <div class="nutri-items d-flex align-items-center justify-content-between p-4">
                         <div class="d-flex align-items-center">
                             <div class="fiber-item d-flex justify-content-center align-items-center">
                              <i class="fa-solid fa-seedling"></i>

                             </div>
                            <span class="calory-text text-gray-700 font-medium text-xs md:text-base">Fiber</span>

                           </div>
                           <span class="span-kcal text-base md:text-xl font-bold text-gray-900">${recipes[random].nutrition.Fiber}</span>

                        </div>
                        <div class="nutri-items d-flex align-items-center justify-content-between p-4">
                         <div class="d-flex align-items-center">
                             <div class="sodium-item d-flex justify-content-center align-items-center">
                               <i class="fa-solid fa-cube"></i>

                             </div>
                             <span class="calory-text text-gray-700 font-medium text-xs md:text-base">Sodium</span>

                           </div>
                           <span class="span-kcal text-base md:text-xl font-bold text-gray-900">${recipes[random].nutrition.Sodium}</span>

                        </div>
                     </div>

                   </div>
                 </div>
                 <div class="tab-pane fade" id="tips-tab-pane" role="tabpanel" aria-labelledby="tips-tab" tabindex="0">
                  <div class="tips-text">
                   <div id="tips-list">
                    ${itemsTips}
                     

                   </div>

                   </div>
                 </div>
                
                </div>
               <div class="line-border d-flex align-items-center">
                <button id="try-another-btn">
                  <i class="fa-solid fa-rotate"></i>
                  Try Another Recipe

                </button>
               </div>
            </div>
         

     `;
     const newTryBtn = document.getElementById("try-another-btn");
    if (newTryBtn) {
        newTryBtn.addEventListener("click", function () {
            loadRandomRecipe();
        });
    }

    }
     
    if (tryBtn) {
        tryBtn.addEventListener("click", function () {
            loadRandomRecipe();
        });
    }

  




     
  









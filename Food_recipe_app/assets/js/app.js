console.log("js loaded");

const searchRandomMeal = () => {
  fetch("https://www.themealdb.com/api/json/v1/1/random.php")
    .then((res) => res.json())
    .then((data) => setData(data));
};
const setData = (data) => {
  let random_recipe = document.getElementById("random_recipe");
  let random_meal_name = document.getElementById("random_meal_name");
  let random_recipe_ingredients = document.getElementById(  
    "random_recipe_ingredients" );

 
  random_image.src = data.meals[0].strMealThumb;
  random_meal_name = data.meals[0].strMeal;
  random_recipe.innerText = data.meals[0].strInstructions;
  random_recipe_ingredients.innerText = [
    data.meals[0].strIngredient1,
    data.meals[0].strIngredient2,
    data.meals[0].strIngredient3,
    data.meals[0].strIngredient4,
    data.meals[0].strIngredient5,
    data.meals[0].strIngredient6,
    data.meals[0].strIngredient7,
    data.meals[0].strIngredient8,
    data.meals[0].strIngredient9,
    data.meals[0].strIngredient10,
    data.meals[0].strIngredient11,
    data.meals[0].strIngredient12,
    data.meals[0].strIngredient13,
    data.meals[0].strIngredient14,
    data.meals[0].strIngredient15,
    data.meals[0].strIngredient16,
  ];
};

//main search bar
let main_food = document.getElementById("food_input");

main_food.addEventListener("keypress", (e) => {
  if (e.key == "Enter") {
    const main_meal = main_food.value;

    sessionStorage.setItem("main_meal_name", main_meal);

    window.location.href = "recipe.html";
  }
});

const searchOnClick = (main_food) => {
  console.log(main_food);

  const main_meal = main_food;

  sessionStorage.setItem("main_meal_name", main_meal);

  window.location.href = "recipe.html";
};
const areaOnClick = (area) => {
  console.log(area);

  const meal_area = area;

  sessionStorage.setItem("main_meal_area", meal_area);

  window.location.href = "recipe.html#area_topic";
};

const categoryOnClick = (category) => {
  console.log(category);

  const meal_category = category;

  sessionStorage.setItem("main_meal_category", meal_category);

  window.location.href = "recipe.html#category_topic";
};

// txtcity.addEventListener("keypress", (e) => {
//   if (e.key == "Enter") {
//     apiCall(txtcity.value);
//   }
// });

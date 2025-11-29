console.log("js loaded");

let ingredient_name = document.getElementById("ingredient_based_search");

ingredient_name.addEventListener("keypress", (e) => {
  if (e.key == "Enter") {
    searchIngredientbasedMeal(ingredient_name.value);
  }
});
const searchIngredientbasedMeal = (ingredient_name) => {
  fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient_name}`
  )
    .then((res) => res.json())
    .then((data) => setIngredientData(data));
};

const setIngredientData = (data) => {
  console.log(data);

  let meal_name1 = document.getElementById("ingredient_based_meal_name1");
  let meal_name2 = document.getElementById("ingredient_based_meal_name2");
  let meal_name3 = document.getElementById("ingredient_based_meal_name3");
  let meal_name4= document.getElementById("ingredient_based_meal_name4");
  let meal_name5= document.getElementById("ingredient_based_meal_name5");
  let meal_name6= document.getElementById("ingredient_based_meal_name6");
  let meal_name7= document.getElementById("ingredient_based_meal_name7");
  let meal_name8= document.getElementById("ingredient_based_meal_name8");
  let meal_name9= document.getElementById("ingredient_based_meal_name9");
  let meal_name10= document.getElementById("ingredient_based_meal_name10");
  let meal_name11= document.getElementById("ingredient_based_meal_name11");
  let meal_name12= document.getElementById("ingredient_based_meal_name12");
  

  meal_name1.innerText = data.meals[0].strMeal;
  ingredient_based_image1.src = data.meals[0].strMealThumb;
    meal_name2.innerText = data.meals[1].strMeal;
  ingredient_based_image2.src = data.meals[1].strMealThumb;
    meal_name3.innerText = data.meals[2].strMeal;
  ingredient_based_image3.src = data.meals[2].strMealThumb;
    meal_name4.innerText = data.meals[3].strMeal;
  ingredient_based_image4.src = data.meals[3].strMealThumb;
   meal_name5.innerText = data.meals[4].strMeal;
  ingredient_based_image5.src = data.meals[4].strMealThumb;
    meal_name6.innerText = data.meals[5].strMeal;
  ingredient_based_image6.src = data.meals[5].strMealThumb;
    meal_name7.innerText = data.meals[6].strMeal;
  ingredient_based_image7.src = data.meals[6].strMealThumb;
    meal_name8.innerText = data.meals[7].strMeal;
  ingredient_based_image8.src = data.meals[7].strMealThumb;
    meal_name9.innerText = data.meals[8].strMeal;
  ingredient_based_image9.src = data.meals[8].strMealThumb;
    meal_name10.innerText = data.meals[9].strMeal;
  ingredient_based_image10.src = data.meals[9].strMealThumb;
    meal_name11.innerText = data.meals[10].strMeal;
  ingredient_based_image11.src = data.meals[10].strMealThumb;
    meal_name12.innerText = data.meals[11].strMeal;
  ingredient_based_image12.src = data.meals[11].strMealThumb;

};
const ingredientOnClick = (name) => {
  const meal_name = name;

  sessionStorage.setItem("indredient_based_main_meal_name", meal_name);

  window.location.href = "recipe.html";
};

const directCIngredientMainMeal1 = () => {
  let ingredient_meal_name1 = document.getElementById(
    "ingredient_based_meal_name1"
  ).innerText;

  ingredientOnClick(ingredient_meal_name1);
};
  const directCIngredientMainMeal2 = () => {
  let ingredient_meal_name2 = document.getElementById(
    "ingredient_based_meal_name2"
  ).innerText;

  ingredientOnClick(ingredient_meal_name2);
 };
  const directCIngredientMainMeal3 = () => {
  let ingredient_meal_name3 = document.getElementById(
    "ingredient_based_meal_name3"
  ).innerText;

  ingredientOnClick(ingredient_meal_name3);
  };
  const directCIngredientMainMeal4 = () => {
  let ingredient_meal_name4 = document.getElementById(
    "ingredient_based_meal_name4"
  ).innerText;

  ingredientOnClick(ingredient_meal_name4);
  };
  const directCIngredientMainMeal5 = () => {
  let ingredient_meal_name5 = document.getElementById(
    "ingredient_based_meal_name5"
  ).innerText;

  ingredientOnClick(ingredient_meal_name5);
  
  };
  const directCIngredientMainMeal6 = () => {
  let ingredient_meal_name6 = document.getElementById(
    "ingredient_based_meal_name6"
  ).innerText;

  ingredientOnClick(ingredient_meal_name6);
  };
  const directCIngredientMainMeal7 = () => {
  let ingredient_meal_name7 = document.getElementById(
    "ingredient_based_meal_name7"
  ).innerText;

  ingredientOnClick(ingredient_meal_name7);
  };
  const directCIngredientMainMeal8 = () => {
  let ingredient_meal_name8 = document.getElementById(
    "ingredient_based_meal_name8"
  ).innerText;

  ingredientOnClick(ingredient_meal_name8);
  };
  const directCIngredientMainMeal9 = () => {
  let ingredient_meal_name9 = document.getElementById(
    "ingredient_based_meal_name9"
  ).innerText;

  ingredientOnClick(ingredient_meal_name9);
  };
  const directCIngredientMainMeal10 = () => {
  let ingredient_meal_name10 = document.getElementById(
    "ingredient_based_meal_name10"
  ).innerText;

  ingredientOnClick(ingredient_meal_name10);
  };
  const directCIngredientMainMeal11 = () => {
  let ingredient_meal_name11 = document.getElementById(
    "ingredient_based_meal_name11"
  ).innerText;

  ingredientOnClick(ingredient_meal_name12);
  };
  const directCIngredientMainMeal12 = () => {
  let ingredient_meal_name12 = document.getElementById(
    "ingredient_based_meal_name12"
  ).innerText;

  ingredientOnClick(ingredient_meal_name12);
};
// searchIngredientbasedMeal(ingredient_name);

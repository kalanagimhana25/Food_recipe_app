console.log("js loaded");

const main_meal_name = sessionStorage.getItem("main_meal_name");
// console.log(main_meal_name);

const main_meal_area = sessionStorage.getItem("main_meal_area");
let area_topic = document.getElementById("area_topic");
area_topic.innerText = main_meal_area;
// console.log(category_topic);

const main_meal_category = sessionStorage.getItem("main_meal_category");
let category_topic = document.getElementById("category_topic");
category_topic.innerText = main_meal_category;
// console.log(main_meal_category);

const meal_name = sessionStorage.getItem("indredient_based_main_meal_name");
console.log(meal_name);

const searchMainMeal = async (main_meal_name) => {
  console.log(main_meal_name);
  await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${main_meal_name}`
  )
    .then((res) => res.json())
    .then((data) => setMainData(data));
};
const searchAreaMeal = async (main_meal_area) => {
  await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${main_meal_area}`
  )
    .then((res) => res.json())
    .then((data) => setAreaData(data));
};
const searchCategoryMeal = async (meal_category) => {
  //  console.log(meal_category)
  await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${meal_category}`
  )
    .then((res) => res.json())
    .then((data) => setCategoryData(data));
};
searchCategoryMeal(main_meal_category);
searchAreaMeal(main_meal_area);
searchMainMeal(main_meal_name);
searchMainMeal(meal_name);

// const processIngredients = (ingredients) => {
//   for (let i = 1; i <= 20; i++) {
//     ingredients.console.log("strIngredient" + i);
//   }
// };

const setMainData = (data) => {
  
  let main_meal_name = document.getElementById("main_meal_name");
  let main_recipe = document.getElementById("main_meal_recipe");
  let main_ingredients = document.getElementById("main_recipe_ingredients");

  main_meal_name.innerText = data.meals[0].strMeal;
  main_recipe.innerText = data.meals[0].strInstructions;
  recipe_main_image.src = data.meals[0].strMealThumb;

  // recipe_main_image.src = data.meals[0].strIngredient1;
  // processIngredients(data.meals[0]);

  main_ingredients.innerText = [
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
    data.meals[0].strIngredient17,
    data.meals[0].strIngredient18,
    data.meals[0].strIngredient19,
    data.meals[0].strIngredient20,
  ];
  
};

const setAreaData = (data) => {
  // console.log(data);
  let meal_name1 = document.getElementById("area_meal_name1");
  let meal_name2 = document.getElementById("area_meal_name2");
  let meal_name3 = document.getElementById("area_meal_name3");
  let meal_name4 = document.getElementById("area_meal_name4");
  let meal_name5 = document.getElementById("area_meal_name5");
  let meal_name6 = document.getElementById("area_meal_name6");
  let meal_name7 = document.getElementById("area_meal_name7");
  let meal_name8 = document.getElementById("area_meal_name8");
  

  meal_name1.innerText = data.meals[0].strMeal;
  area_image1.src = data.meals[0].strMealThumb;
  meal_name2.innerText = data.meals[1].strMeal;
  area_image2.src = data.meals[1].strMealThumb;
  meal_name3.innerText = data.meals[2].strMeal;
  area_image3.src = data.meals[2].strMealThumb;
  meal_name4.innerText = data.meals[3].strMeal;
  area_image4.src = data.meals[3].strMealThumb;
  meal_name5.innerText = data.meals[4].strMeal;
  area_image5.src = data.meals[4].strMealThumb;
  meal_name6.innerText = data.meals[5].strMeal;
  area_image6.src = data.meals[5].strMealThumb;
  meal_name7.innerText = data.meals[6].strMeal;
  area_image7.src = data.meals[6].strMealThumb;
  meal_name8.innerText = data.meals[7].strMeal;
  area_image8.src = data.meals[7].strMealThumb;

  // processIngredients(data.meals[0]);
  
};
const setCategoryData = (data) => {
  
  let meal_name1 = document.getElementById("category_meal_name1");
  let meal_name2 = document.getElementById("category_meal_name2");
  let meal_name3 = document.getElementById("category_meal_name3");
  let meal_name4 = document.getElementById("category_meal_name4");
  let meal_name5 = document.getElementById("category_meal_name5");
  let meal_name6 = document.getElementById("category_meal_name6");
  let meal_name7 = document.getElementById("category_meal_name7");
  let meal_name8 = document.getElementById("category_meal_name8");
  
  meal_name1.innerText = data.meals[0].strMeal;
  category_image1.src = data.meals[0].strMealThumb;
  meal_name2.innerText = data.meals[1].strMeal;
  category_image2.src = data.meals[1].strMealThumb;
  meal_name3.innerText = data.meals[2].strMeal;
  category_image3.src = data.meals[2].strMealThumb;
  meal_name4.innerText = data.meals[3].strMeal;
  category_image4.src = data.meals[3].strMealThumb;
  meal_name5.innerText = data.meals[4].strMeal;
  category_image5.src = data.meals[4].strMealThumb;
  meal_name6.innerText = data.meals[5].strMeal;
  category_image6.src = data.meals[5].strMealThumb;
  meal_name7.innerText = data.meals[6].strMeal;
  category_image7.src = data.meals[6].strMealThumb;
  meal_name8.innerText = data.meals[7].strMeal;
  category_image8.src = data.meals[7].strMealThumb;


  // recipe_main_image.src = data.meals[0].strIngredient1;
  // processIngredients(data.meals[0]);

  // main_ingredients.innerText = data.meals[0].strIngredient1;
};




const directAreaMainMeal1 = () => {
  let area_meal_name1 = document.getElementById("area_meal_name1").innerText;
  searchMainMeal(area_meal_name1);
};

const directAreaMainMeal2 = () => {
  let area_meal_name2 = document.getElementById("area_meal_name2").innerText;
  searchMainMeal(area_meal_name2);
};
const directAreaMainMeal3 = () => {
  let area_meal_name3 = document.getElementById("area_meal_name3").innerText;
  searchMainMeal(area_meal_name3);
};
const directAreaMainMeal4 = () => {
  let area_meal_name4 = document.getElementById("area_meal_name4").innerText;
  searchMainMeal(area_meal_name4);
};
const directAreaMainMeal5 = () => {
  let area_meal_name5 = document.getElementById("area_meal_name5").innerText;
  searchMainMeal(area_meal_name5);
};
const directAreaMainMeal6 = () => {
  let area_meal_name6 = document.getElementById("area_meal_name6").innerText;
  searchMainMeal(area_meal_name6);
};
const directAreaMainMeal7 = () => {
  let area_meal_name7 = document.getElementById("area_meal_name7").innerText;
  searchMainMeal(area_meal_name7);
};
const directAreaMainMeal8 = () => {
  let area_meal_name8 = document.getElementById("area_meal_name8").innerText;
  searchMainMeal(area_meal_name8);
};






const directCategoryMainMeal1 = () => {
  let category_meal_name1 = document.getElementById("category_meal_name1").innerText;
  searchMainMeal(category_meal_name1);
};
const directCategoryMainMeal2 = () => {
  let category_meal_name2 = document.getElementById("category_meal_name2").innerText;
  searchMainMeal(category_meal_name2);
};
const directCategoryMainMeal3 = () => {
  let category_meal_name3 = document.getElementById("category_meal_name3").innerText;
  searchMainMeal(category_meal_name3);
};
const directCategoryMainMeal4 = () => {
  let category_meal_name4 = document.getElementById("category_meal_name4").innerText;
  searchMainMeal(category_meal_name4);
};
const directCategoryMainMeal5 = () => {
  let category_meal_name5 = document.getElementById("category_meal_name5").innerText;
  searchMainMeal(category_meal_name5);
};
const directCategoryMainMeal6 = () => {
  let category_meal_name6 = document.getElementById("category_meal_name6").innerText;
  searchMainMeal(category_meal_name6);
};
const directCategoryMainMeal7 = () => {
  let category_meal_name7 = document.getElementById("category_meal_name7").innerText;
  searchMainMeal(category_meal_name7);
};
const directCategoryMainMeal8 = () => {
  let category_meal_name8 = document.getElementById("category_meal_name8").innerText;
  searchMainMeal(category_meal_name8);
};

import { BASE_URL } from "./info.js";

const fragment = document.createDocumentFragment();
const max_recipes = 12;

for (let index = 0; index < max_recipes; index++) {
    await fetch(`${BASE_URL}/random.php`)
    .then(response => response.json())
    .then(data => {
        console.log(data);

        const meal = data.meals[0]
    
        const recipeCard = document.querySelector('#recipe-card').content.cloneNode(true);
        const recipeTitle = recipeCard.querySelector('#recipe-title');
        recipeTitle.innerText = meal.strMeal;
        const img = recipeCard.querySelector('img');
        img.src = meal.strMealThumb;
        img.alt = meal.strMeal;
        recipeCard.querySelector('.recipe-area').innerText = meal.strArea;
        recipeCard.querySelector('.recipe-category').innerText = meal.strCategory;

        const recipeLink = recipeCard.querySelector('#recipe-link');
        recipeLink.href = `recipe.htm?id=${meal.idMeal}`;

        fragment.append(recipeCard)
        document.querySelector('#recipe-list').append(fragment)
    })
    .catch (error => console.log(error))
}
document.querySelector('#recipe-list').append(fragment)


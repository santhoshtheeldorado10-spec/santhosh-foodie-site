const API_KEY = "919d4393b70f4afd869366c2c846f175";

async function searchRecipes() {
  let query = document.getElementById("search").value;
  let diet = document.getElementById("diet").value;
  let cuisine = document.getElementById("cuisine").value;

  document.getElementById("loader").classList.remove("hidden");

  try {
    let url = `https://api.spoonacular.com/recipes/complexSearch?query=${query}&diet=${diet}&cuisine=${cuisine}&number=12&apiKey=${API_KEY}`;

    let res = await fetch(url);
    let data = await res.json();

    displayRecipes(data.results);
  } catch (err) {
    alert("Error loading recipes");
  }

  document.getElementById("loader").classList.add("hidden");
}

function displayRecipes(recipes) {
  let container = document.getElementById("recipes");
  container.innerHTML = "";

  recipes.forEach((r) => {
    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${r.image}">
      <h3>${r.title}</h3>
      <button onclick="getDetails(${r.id})">View Recipe</button>
    `;

    container.appendChild(div);
  });
}

async function getDetails(id) {
  let res = await fetch(
    `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`,
  );
  let data = await res.json();

  document.getElementById("title").innerText = data.title;
  document.getElementById("img").src = data.image;

  // Tags
  let tags = "";
  if (data.vegetarian) tags += "<span>Vegetarian</span>";
  if (data.vegan) tags += "<span>Vegan</span>";
  if (data.glutenFree) tags += "<span>Gluten Free</span>";
  document.getElementById("tags").innerHTML = tags;

  // Ingredients
  let ing = "";
  data.extendedIngredients.forEach((i) => {
    ing += `<li>${i.original}</li>`;
  });
  document.getElementById("ingredients").innerHTML = ing;

  // Instructions
  document.getElementById("instructions").innerHTML =
    data.instructions || "No instructions available";

  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

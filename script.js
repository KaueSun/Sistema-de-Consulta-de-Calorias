const API_KEY = "mcfcjacqR0GaMrEqbRivxuxpiHQTsYuEhzzj19kc";

const foodInput = document.getElementById("foodInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const result = document.getElementById("result");

const foodName = document.getElementById("foodName");
const calories = document.getElementById("calories");
const protein = document.getElementById("protein");
const carbs = document.getElementById("carbs");
const fat = document.getElementById("fat");

searchBtn.addEventListener("click", searchFood);
foodInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    searchFood();
  }
});

const foodDictionary = {
  "feijao": "beans",
  "feijão": "beans",
  "macarrao": "pasta",
  "macarrão": "pasta",
  "arroz": "rice",
  "frango": "chicken",
  "carne": "beef",
  "ovo": "egg",
  "leite": "milk",
  "queijo": "cheese",
  "maca": "apple",
  "maçã": "apple",
  "banana": "banana",
  "batata": "potato",
  "pao": "bread",
  "pão": "bread",
  "alface": "lettuce",
  "tomate": "tomato"
};

async function searchFood() {
  const originalQuery = foodInput.value.trim();

  clearScreen();

  if (!originalQuery) {
    message.textContent = "Digite o nome de um alimento.";
    return;
  }

  message.textContent = "Buscando alimento...";

  try {
    const queryInEnglish = translateFoodName(originalQuery);

    let food = await fetchFood(queryInEnglish);

    if (!food && queryInEnglish !== originalQuery) {
      food = await fetchFood(originalQuery);
    }

    if (!food) {
      message.textContent = "Alimento não encontrado.";
      return;
    }

    const nutrients = food.foodNutrients || [];

    foodName.textContent = food.description || "Nome não disponível";
    calories.textContent = `${getNutrientValue(nutrients, "Energy")} kcal`;
    protein.textContent = `${getNutrientValue(nutrients, "Protein")} g`;
    carbs.textContent = `${getNutrientValue(nutrients, "Carbohydrate, by difference")} g`;
    fat.textContent = `${getNutrientValue(nutrients, "Total lipid (fat)")} g`;

    message.textContent = "";
    result.classList.remove("hidden");
  } catch (error) {
    message.textContent = "Erro ao buscar dados. Verifique sua chave da API.";
    console.error(error);
  }
}

async function fetchFood(query) {
  const url = `https://api.nal.usda.gov/fdc/v1/foods/search?query=${encodeURIComponent(query)}&pageSize=1&api_key=${API_KEY}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Erro ao conectar com a API.");
  }

  const data = await response.json();

  if (!data.foods || data.foods.length === 0) {
    return null;
  }

  return data.foods[0];
}

function translateFoodName(name) {
  const normalized = removeAccents(name.toLowerCase().trim());
  return foodDictionary[normalized] || name;
}

function removeAccents(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function getNutrientValue(nutrients, nutrientName) {
  const nutrient = nutrients.find(item => item.nutrientName === nutrientName);

  if (!nutrient || nutrient.value == null) {
    return "0";
  }

  return Number(nutrient.value).toFixed(2);
}

function clearScreen() {
  message.textContent = "";
  result.classList.add("hidden");
  foodName.textContent = "";
  calories.textContent = "0 kcal";
  protein.textContent = "0 g";
  carbs.textContent = "0 g";
  fat.textContent = "0 g";
}
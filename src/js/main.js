import { displayPlants } from "./ui.js"
import { getPlants,addPlant,updatePlant,deletePlant   } from "./inventory.js";
import {getTotalReferences,getTotalQuantity,getTotalValue} from "./kpis.js"
import { getCity,getWeather } from "./weather.js";
import { validatePlant } from "./validation.js";

let cardplante = document.getElementById("card-plante")
let btnajouter = document.getElementById("btn-ajouter")
let modalplante = document.getElementById("modal-plante")
let btnfermer = document.getElementById("btn-fermer")
let btnsubmit = document.getElementById("submit")
let formplant = document.getElementById("form-plante")
let inputName = document.getElementById("name")
let scientificName = document.getElementById("scientificName")
let category = document.getElementById("category")
let exposition = document.getElementById("exposition")
let watering = document.getElementById("watering")
let quantity = document.getElementById("quantity")
let price = document.getElementById("price")
let image = document.getElementById("image")
let mood = "add";
let editingPlantId = null;

let totalReferences = document.getElementById("total-references")
let totalQuantity = document.getElementById("total-quantity")
let totalValue = document.getElementById("total-value")

let searchInput = document.getElementById("search-input");
let categoryFilter = document.getElementById("category-filter")
let sortPlants = document.getElementById("sort-plants")
let plants ;


let btnrechercheVille = document.getElementById("btnrecherche")
let inputRechercheville = document.getElementById("input-rechercheville")
let temperature = document.getElementById("temperature");
let wind = document.getElementById("wind")
let precipitation = document.getElementById("precipitation")
let wateringAdvice = document.getElementById("watering-advice")  

let errorMessage = document.getElementById("error-message");
let validationError = document.getElementById("validation-error");

async function init(){
    plants = await getPlants();
    totalReferences.textContent=getTotalReferences(plants);
    totalQuantity.textContent = getTotalQuantity(plants);
    totalValue.textContent = getTotalValue(plants);
    displayPlants(plants,cardplante,prepareUpdate,handleDelete)
}
init()

btnajouter.addEventListener("click",()=>{
    modalplante.style.display="flex"
})

btnfermer.addEventListener("click",()=>{
    modalplante.style.display="none"
})



formplant.addEventListener("submit", (event) => {
    event.preventDefault();
    let newPlant = {
        id: `plt-${Date.now()}`,
        name: inputName.value,
        scientificName: scientificName.value,
        category: category.value,
        exposition: exposition.value,
        watering: watering.value,
        quantity: Number(quantity.value),
        price: Number(price.value),
        image: image.value
    };

    validationError.textContent = "";

    let validationMessage = validatePlant(newPlant);

    if (validationMessage) {
    validationError.textContent = validationMessage;
    return;
}

    

    let updatedPlants;

    if (mood === "add") {
        updatedPlants = addPlant(newPlant);
    } else {
        newPlant.id = editingPlantId;
        updatedPlants = updatePlant(newPlant);
    }

    applyFilters();
    updateDashboard(updatedPlants)
    clearData();

    mood = "add";
    editingPlantId = null;
    btnsubmit.textContent = "Ajouter";

    modalplante.style.display = "none";
});

function clearData(){
    inputName.value="";
    scientificName.value="";
    category.value="";
    exposition.value="";
    watering.value="";
    quantity.value="";
    price.value="";
    image.value="";
    inputName.focus();
}

function prepareUpdate(plant) {
    mood = "update";
    editingPlantId = plant.id;
    inputName.value = plant.name;
    scientificName.value = plant.scientificName;
    category.value = plant.category;
    exposition.value = plant.exposition;
    watering.value = plant.watering;
    quantity.value = plant.quantity;
    price.value = plant.price; 
    image.value = plant.image;
    modalplante.style.display = "flex";
    btnsubmit.textContent = "Mise A jour";

    inputName.focus()
}


function handleDelete(plant) {
    const confirmer = confirm(`Voulez-vous supprimer ${plant.name} ?`);

    if (confirmer) {
        const updatedPlants = deletePlant(plant.id);
        applyFilters();
        updateDashboard(updatedPlants)
    }
}

function updateDashboard(plants){
    totalReferences.textContent=getTotalReferences(plants);
    totalQuantity.textContent = getTotalQuantity(plants);
    totalValue.textContent = getTotalValue(plants);

}




function applyFilters(){
    let searchImp = searchInput.value.toLowerCase()

    let filteredPlants = plants.slice();
    
    let selectedCategory = categoryFilter.value;

    let selectedSort = sortPlants.value;

    if(selectedCategory !== "all"){

        filteredPlants = filteredPlants.filter(plant=>{

            return   plant.category === selectedCategory
        })
}
filteredPlants = filteredPlants.filter(plant => {

return plant.name.toLowerCase().includes(searchImp) || plant.scientificName.toLowerCase().includes(searchImp)
})
    if(selectedSort === "name-asc"){
    filteredPlants = filteredPlants.sort((a,b) =>{
    return a.name.localeCompare(b.name);
    })
}else if(selectedSort === "name-desc"){
filteredPlants = filteredPlants.sort((a,b) =>{
    return b.name.localeCompare(a.name);
    })
}else if(selectedSort === "price-asc"){
    filteredPlants = filteredPlants.sort((a,b) =>{
        return a.price - b.price ;
    })
}else if(selectedSort === "price-desc"){
filteredPlants = filteredPlants.sort((a,b) =>{
        return b.price - a.price ;
    })
}else if(selectedSort === "quantity") {
    filteredPlants = filteredPlants.sort((a,b) =>{
        return a.quantity - b.quantity ;
    })
}
displayPlants(filteredPlants, cardplante, prepareUpdate, handleDelete);
}

searchInput.addEventListener("input",function(){
    applyFilters()
})
categoryFilter.addEventListener("change",function(){
    applyFilters()
})
sortPlants.addEventListener("change",function(){
    applyFilters()
})


// partie meteo


btnrechercheVille.addEventListener("click",async function(){
    try{
    errorMessage.textContent = "";

    let input = inputRechercheville.value.trim().toLowerCase();

    if (input === "") {
            temperature.textContent = "";
            wind.textContent = "";
            precipitation.textContent = "";
            wateringAdvice.textContent = "";
            throw new Error("Veuillez saisir une ville");
        }
        
    let city = await getCity(input)

    let weatherData = await getWeather(city)
    
    temperature.textContent = weatherData.temperature_2m+ " °C";
    
    wind.textContent = weatherData.wind_speed_10m+ " km/h" ;

    precipitation.textContent = weatherData.precipitation+ "  mm" ;

    if (weatherData.precipitation > 0.5) {
    wateringAdvice.textContent = "Réduisez l'arrosage, il pleut actuellement.";
} else {
    wateringAdvice.textContent = "Arrosage recommandé selon les besoins des plantes.";
}
    }catch(error){
    temperature.textContent = "";
    wind.textContent = "";
    precipitation.textContent = "";
    wateringAdvice.textContent = "";
    errorMessage.textContent = error.message;
    }
})
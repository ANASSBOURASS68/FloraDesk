import { displayPlants } from "./ui.js"
import { getPlants,addPlant,updatePlant,deletePlant   } from "./inventory.js";
import {getTotalReferences,getTotalQuantity,getTotalValue} from "./kpis.js"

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


async function init(){
    const plants = await getPlants();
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

    let updatedPlants;

    if (mood === "add") {
        updatedPlants = addPlant(newPlant);
    } else {
        newPlant.id = editingPlantId;
        updatedPlants = updatePlant(newPlant);
    }

    displayPlants(updatedPlants, cardplante, prepareUpdate,deletePlant);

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
        displayPlants(updatedPlants, cardplante, prepareUpdate, handleDelete);
        updateDashboard(updatedPlants)
    }
}

function updateDashboard(plants){
        totalReferences.textContent=getTotalReferences(plants);
    totalQuantity.textContent = getTotalQuantity(plants);
    totalValue.textContent = getTotalValue(plants);

}
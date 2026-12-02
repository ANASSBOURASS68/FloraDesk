let plants = [];
const STORAGE_KEY = "floradesk-plants";

export async function getPlants() {
    try {
        const savedPlants = localStorage.getItem(STORAGE_KEY);
        if (savedPlants) {
        plants = JSON.parse(savedPlants);
        return plants;
}
        const res = await fetch("./plants.json");

        if (!res.ok) {
            throw new Error("Erreur lors du chargement des données");
        }

        const data = await res.json();

        plants = data.plants;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));

        return plants;

    } catch (error) {
        console.error("error", error);
        return [];
    }
}

export function addPlant(newPlant){
    plants.push(newPlant)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
    return plants;
}

export function updatePlant(updatedPlant) {
const index = plants.findIndex(plant => plant.id === updatedPlant.id);
plants[index] = updatedPlant;
return plants;
}
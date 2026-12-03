let plants = [];

export async function getPlants() {
    try {
        const res = await fetch("./plants.json");

        if (!res.ok) {
            throw new Error("Erreur lors du chargement des données");
        }

        const data = await res.json();

        plants = data.plants;

        return plants;

    } catch (error) {
        console.error("error", error);
        return [];
    }
}

export function addPlant(newPlant){
    plants.push(newPlant)
    return plants;
}

export function updatePlant(updatedPlant) {
const index = plants.findIndex(plant => plant.id === updatedPlant.id);
if (index !== -1) {
        plants[index] = updatedPlant;
    }
return plants;
}

export function deletePlant(id) {
    const index = plants.findIndex(plant => plant.id === id);

    if (index !== -1) {
        plants.splice(index, 1);
    }

    return plants;
}

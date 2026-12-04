
export function validatePlant(plant) {

    const nameRegex = /^[a-zA-Z ]+$/;
    const numberRegex = /^[0-9]+$/;
    const priceRegex = /^[0-9]+(\.[0-9]+)?$/;

    
    if (!nameRegex.test(plant.name)) {
        return "Nom invalide";
    }

    if (!nameRegex.test(plant.scientificName)) {
        return "Nom scientifique invalide";
    }

    if (!numberRegex.test(String(plant.quantity))) {
        return "Quantité invalide";
    }

    if (!priceRegex.test(String(plant.price))) {
        return "Prix invalide";
    }
    return null;
}

let cardplante = document.getElementById("card-plante")

async function getData() {
    try{
        const res = await fetch("./plants.json");
        if (!res.ok) {
            throw new Error("Erreur lors du chargement des données");
        }
        const data = await res.json();
        const plants = data.plants;
        // console.log(plants);

        plants.forEach(plant =>{
            const card = document.createElement("div");
            card.classList.add("card");

            const image = document.createElement("img");
            image.src = plant.image;
            image.alt = plant.name;

            const title = document.createElement("h2");
            title.classList.add("title")
            title.textContent=plant.name

            const scientificName = document.createElement("p");
            scientificName.classList.add("scientificName")
            scientificName.textContent=plant.scientificName


           let status;
            let badgeClass;

            if (plant.quantity === 0) {
            status = "Rupture de stock";
            badgeClass = "rupture";
            } else if (plant.quantity <= 5) {
            status = "Stock faible";
            badgeClass = "faible";
            } else {
            status = "Stock disponible";
            badgeClass = "disponible";
            }

            let badge = document.createElement("span");
            badge.classList.add("badge", badgeClass);
            badge.textContent = status;



            let category = document.createElement("p")
            category.classList.add("category");
            category.textContent=plant.category



            let exposition = document.createElement("p");
            exposition.classList.add("exposition");

            if (plant.exposition === "Plein soleil") {
            exposition.textContent = "☀️ Plein soleil";
            } else if (plant.exposition === "Mi-ombre") {
            exposition.textContent = "🌤️ Mi-ombre";
            } else if (plant.exposition === "Ombre") {
            exposition.textContent = "🌳 Ombre";
            } else {
            exposition.textContent = plant.exposition;
            }


            let watering = document.createElement("p");
            watering.classList.add("watering");

            if (plant.watering === "Fréquent") {
            watering.textContent = "💧💧 Arrosage fréquent";
            } else if (plant.watering === "Modéré") {
            watering.textContent = "💧 Arrosage modéré";
            } else if (plant.watering === "Rare") {
            watering.textContent = "💧 Arrosage rare";
            } else {
            watering.textContent = plant.watering;
            }


            let quantity = document.createElement("p");
            quantity.classList.add("quantity");
            if (plant.quantity === 0) {
            quantity.textContent = "❌ Rupture de stock";
            quantity.classList.add("quantity", "rupture");
            } else if (plant.quantity <= 5) {
            quantity.textContent = `🔴 Quantité faible : ${plant.quantity}`;
            quantity.classList.add("quantity", "faible");
            } else if (plant.quantity <= 20) {
            quantity.textContent = `🟡 Quantité moyenne : ${plant.quantity}`;
            quantity.classList.add("quantity", "moyenne");
            } else {
            quantity.textContent = `🟢 Stock suffisant : ${plant.quantity}`;
            quantity.classList.add("quantity", "suffisant");
            }


            let price = document.createElement("p");
            price.classList.add("price");
            price.textContent = `💰 Prix : ${plant.price} DH`;

            let actions = document.createElement("div");
            actions.classList.add("actions");

            let btnDelete = document.createElement("button")
            btnDelete.classList.add("btnDelete");
            btnDelete.textContent="Supprimer"


            let btnUpdate = document.createElement("button")
            btnUpdate.classList.add("btnUpdate");
            btnUpdate.textContent="Modifier"

            actions.append(btnDelete,btnUpdate)

            card.append(image,title,scientificName,badge,category,exposition,watering,quantity,price,actions)
            cardplante.appendChild(card)
            
        })
        
    }
    catch (error){
        console.error("error" , error)
    }
}

getData()
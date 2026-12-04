export async function getCity(city){
const url = "https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&countryCode=MA&count=1";
try{
    const res = await fetch(url)
    if(!res.ok){
        throw new Error("Erreur lors du chargement des données");
    }
    const data = await res.json()
if (!data.results || data.results.length === 0) 
    {

    throw new Error("Cette ville est introuvable");

}    return {
        latitude : data.results[0].latitude,
        longitude : data.results[0].longitude,
    }

}catch(error){
    console.error(error,"error");
    throw error;
    
}

}


export async function getWeather({latitude,longitude}) {
const url = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m";
try{
    const res = await fetch(url)
    if(!res.ok){
        throw new Error("Erreur lors du chargement des données");
    }
    const data = await res.json();
    if(!data.current){
    throw new Error("données météo indisponibles");
    }
    return {
        temperature_2m : data.current.temperature_2m,
        relative_humidity_2m : data.current.relative_humidity_2m,
        precipitation : data.current.precipitation,
        wind_speed_10m : data.current.wind_speed_10m
    }
}catch(error){
        console.error(error,"error")
        throw error;
}
}


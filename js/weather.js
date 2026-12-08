
const form = document.getElementById("weather-form");
const input = document.getElementById("city-input");
const box = document.getElementById("weather-content");

async function meteo(ville) {
    try {
        box.textContent = "Chargement...";
        let res = await fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + ville + "&count=1&language=fr");
        let data = await res.json();
        if (!data.results) {
            box.textContent = "Ville introuvable";
            return;
        }
        let lat = data.results[0].latitude;
        let lon = data.results[0].longitude;
        let nom = data.results[0].name;

        let res2 = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" +lat + "&longitude=" + lon +"&current=temperature_2m,precipitation,wind_speed_10m");
        let data2 = await res2.json();
        let temp = data2.current.temperature_2m;
        let pluie = data2.current.precipitation;
        let vent = data2.current.wind_speed_10m;

        let conseil = "Vérifier l'humidité du sol";
        if (pluie > 0) {
            conseil = "Réduire l'arrosage.";
        } else if (temp > 30) {
            conseil = "Surveiller l'hydratation des plantes.";
        } else if (vent > 30) {
            conseil = "Protéger les plantes du vent.";
        }
        box.innerHTML = `
            <h3>${nom}</h3>
            <p>Température : ${temp} °C</p>
            <p>Vent : ${vent} km/h</p>
            <p>Pluie : ${pluie} mm</p>
            <p>Conseil : ${conseil}</p>
        `;
        localStorage.setItem("weather-city", nom);
    } catch (error) {
        box.textContent = "Erreur de chargement météo";
    }
}
form.addEventListener("submit", function(e) {
    e.preventDefault();
    let ville = input.value.trim();
    if (ville !== "") {
        meteo(ville);
    }
});
let villeSave = localStorage.getItem("weather-city");
if (villeSave) {
    input.value = villeSave;
    meteo(villeSave);
} else {
    input.value = "Safi";
    meteo("Safi");
}

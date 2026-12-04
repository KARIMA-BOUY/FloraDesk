
const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const content = document.getElementById("weather-content");



async function getWeather(city) {
    try {
        content.innerHTML = "Chargement...";
        let response = await fetch( "https://geocoding-api.open-meteo.com/v1/search?name=" +city +"&count=1&language=fr&format=json");
        let data = await response.json();
        if (!data.results) {
            content.innerHTML = "Ville introuvable";
            return;
        }
        let latitude = data.results[0].latitude;
        let longitude = data.results[0].longitude;
        let name = data.results[0].name;
        let weatherResponse = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" +longitude + "&current=temperature_2m,precipitation,wind_speed_10m" );
        let weatherData = await weatherResponse.json();
        let temperature = weatherData.current.temperature_2m;
        let rain = weatherData.current.precipitation;
        let wind = weatherData.current.wind_speed_10m;
        let advice = "";
        if (rain > 0) {
            advice = "Réduire l'arrosage.";
        } else if (temperature > 30) {
            advice = "Surveiller l'hydratation des plantes.";
        } else if (wind > 30) {
            advice = "Protéger les plantes du vent.";
        } else {
            advice = "Vérifier l'humidité du sol.";
        }
        content.innerHTML = `
            <h3 class="font-bold">${name}</h3>
            <p class="text-3xl font-bold text-green-700">
                ${temperature} °C
            </p>
            <p>Vent : ${wind} km/h</p>
            <p>Précipitations : ${rain} mm</p>
            <p class="mt-3 text-green-700">
                Conseil : ${advice}
            </p>
        `;
        localStorage.setItem("weather-city", name);
    } catch (error) {
        content.innerHTML = "Erreur de chargement météo";
    }
}
form.addEventListener("submit", function(e) {
    e.preventDefault();
    let city = cityInput.value.trim();
    if (city !== "") {
        getWeather(city);
    }
});
let savedCity = localStorage.getItem("weather-city");
if (savedCity) {
    cityInput.value = savedCity;
    getWeather(savedCity);
} else {
    cityInput.value = "Safi";
    getWeather("Safi");
}

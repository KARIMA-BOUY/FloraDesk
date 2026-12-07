
const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const content = document.getElementById("weather-content");

async function getWeather(city) {
    try {
        content.innerHTML = "Chargement...";
        let response = await fetch(
            "https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1&language=fr"
        );
        let data = await response.json();
        if (!data.results) {
            content.innerHTML = "Ville introuvable";
            return;
        }
        let latitude = data.results[0].latitude;
        let longitude = data.results[0].longitude;
        let name = data.results[0].name;

        let response2 = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&current=temperature_2m,precipitation,wind_speed_10m"
        );

        let data2 = await response2.json();

        let temperature = data2.current.temperature_2m;
        let rain = data2.current.precipitation;
        let wind = data2.current.wind_speed_10m;


        let advice = "Vérifier l'humidité du sol";
        if (rain > 0) {
            advice = "Réduire l'arrosage.";
        }
        if (temperature > 30) {
            advice = "Surveiller l'hydratation des plantes.";
        }
        if (wind > 30) {
            advice = "Protéger les plantes du vent.";
        }
       
        content.innerHTML = `
            <h3>${name}</h3>
            <p>${temperature} °C</p>
            <p>Vent : ${wind} km/h</p>
            <p>Précipitations : ${rain} mm</p>
            <p>Conseil : ${advice}</p>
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

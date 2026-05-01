const apiKey = "332f77379cc64bf8a0ed44b5ff1a5f9b";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {
        const data = await response.json();

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.wind.speed + " km/h";

        const condition = data.weather[0].main;
        console.log("Weather condition:", condition); // Debug log

        if (condition == "Clouds") {
            weatherIcon.src = "clouds.png";
        } else if (condition == "Clear") {
            weatherIcon.src = "clear.png";
        } else if (condition == "Rain") {
            weatherIcon.src = "rain.png";
        } else if (condition == "Drizzle") {
            weatherIcon.src = "drizzle.png";
        } else if (condition == "Mist") {
            weatherIcon.src = "mist.png";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }
}

searchBtn.addEventListener("click", () => {
    const city = searchBox.value.trim();
    if (city) checkWeather(city);
});


checkWeather(); 

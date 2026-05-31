const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

const apiKey = "54008f345727b11152484011bc95078b";

searchBtn.addEventListener("click", async () => {

    const city = cityInput.value.trim();

    if (!city) {
        weatherResult.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    try {

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            weatherResult.innerHTML = "<p>City not found!</p>";
            return;
        }

        weatherResult.innerHTML = `
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png">

            <h2>${data.name}</h2>

            <h1>${Math.round(data.main.temp)}°C</h1>

            <p><strong>${data.weather[0].main}</strong></p>

            <p>Feels Like: ${Math.round(data.main.feels_like)}°C</p>

            <p>Humidity: ${data.main.humidity}%</p>

            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;

    } catch (error) {

        weatherResult.innerHTML =
            "<p>Something went wrong. Try again.</p>";

        console.log(error);
    }
});
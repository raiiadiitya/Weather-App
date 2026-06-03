const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

const apiKey = "54008f345727b11152484011bc95078b";

async function getWeather(city) {

    if (!city) return;

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();

        const forecastUrl =
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

        const forecastResponse = await fetch(forecastUrl);
        const forecastData = await forecastResponse.json();

        if (data.cod != 200) {
            weatherResult.innerHTML = "<p>City not found!</p>";
            return;
        }

        // Dynamic Background

// Dynamic Background

const weatherType = data.weather[0].main;
console.log(weatherType);

const hour = new Date().getHours();

if (hour >= 19 || hour <= 5) {

    document.body.style.backgroundImage =
    "url('images/night.jpg')";

}
else if (weatherType === "Clear") {

    document.body.style.backgroundImage =
    "url('images/sunny.jpg')";

}
else if (weatherType === "Clouds") {
    document.body.style.backgroundImage =
    "url('images/cloudy.jpg')";
}
else if (
    weatherType === "Rain" ||
    weatherType === "Drizzle" ||
    weatherType === "Thunderstorm"
) {

    document.body.style.backgroundImage =
    "url('images/rain.jpg')";

}
else if (
    weatherType === "Haze" ||
    weatherType === "Fog" ||
    weatherType === "Smoke"
) {
    document.body.style.backgroundImage =
    "url('images/haze.jpg')";
}
else {

    document.body.style.backgroundImage =
    "url('images/mist.jpg')";

}

        // Hourly Forecast

        let hourlyHTML = "";

        forecastData.list.slice(0, 8).forEach(item => {

            const time = new Date(item.dt_txt)
                .toLocaleTimeString([], {
                    hour: "numeric"
                });

            hourlyHTML += `
                <div class="hour-card">
                    <p>${time}</p>

                    <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png">

                    <h4>${Math.round(item.main.temp)}°</h4>
                </div>
            `;
        });

        // 5 Day Forecast

        let dailyHTML = "";

        for (let i = 0; i < forecastData.list.length; i += 8) {

            const day = forecastData.list[i];

            const date = new Date(day.dt_txt);

            const dayName = date.toLocaleDateString("en-US", {
                weekday: "short"
            });

            dailyHTML += `
                <div class="day-card">

                    <h3>${dayName}</h3>

                    <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">

                    <h4>${Math.round(day.main.temp)}°C</h4>

                    <p>${day.weather[0].main}</p>

                </div>
            `;
        }

        // Sunrise Sunset

        const sunrise = new Date(data.sys.sunrise * 1000)
            .toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

        const sunset = new Date(data.sys.sunset * 1000)
            .toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

        weatherResult.innerHTML = `

        <div class="weather-card">

            <img class="weather-icon"
            src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png">

            <div class="main-weather">

                <h2>${data.name}</h2>

                <h1>${Math.round(data.main.temp)}°C</h1>

                <h3>${data.weather[0].main}</h3>

            </div>

            <div class="weather-details">

                <p>🌡️ Feels Like: ${Math.round(data.main.feels_like)}°C</p>

                <p>💧 Humidity: ${data.main.humidity}%</p>

                <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>

            </div>

        </div>

        <div class="hourly-box">

            <h3>Hourly Forecast</h3>

            <div class="hourly-container">

                ${hourlyHTML}

            </div>

        </div>

        <div class="forecast-container">

            <h3>5-Day Forecast</h3>

            <div class="daily-container">

                ${dailyHTML}

            </div>

        </div>

        <div class="sun-box">

            <h3>Sun Information</h3>

            <div class="sun-container">

                <div class="sun-card">
                    <h4>🌅 Sunrise</h4>
                    <p>${sunrise}</p>
                </div>

                <div class="sun-card">
                    <h4>🌇 Sunset</h4>
                    <p>${sunset}</p>
                </div>

            </div>

        </div>
        `;

    }
    catch (error) {

        weatherResult.innerHTML =
            "<p>Something went wrong. Try again.</p>";

        console.log(error);
    }
}

// Search Button

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    getWeather(city);

});

// Auto Current Location

async function loadWeatherByCoords(lat, lon) {

    try {

        const geoUrl =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

        const response = await fetch(geoUrl);
        const data = await response.json();

        cityInput.value = data.name;

        getWeather(data.name);

    }
    catch (error) {

        console.log(error);

    }
}

window.addEventListener("load", () => {

    navigator.geolocation.getCurrentPosition(

        (position) => {

            loadWeatherByCoords(
                position.coords.latitude,
                position.coords.longitude
            );

        },

        () => {

            cityInput.value = "Delhi";

            getWeather("Delhi");

        }

    );

});
cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        searchBtn.click();

    }

});
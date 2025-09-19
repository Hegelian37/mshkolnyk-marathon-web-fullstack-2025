const API_KEY = "c1d19867b238d57f5cbf07b6b86deb2b";
const forecastContainer = document.getElementById("forecast");

const city = "Stockholm"; // change to any other to test, idk

async function getCityCoordinates(city) {
    const geoUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${API_KEY}`;
    const response = await fetch(geoUrl);
    const data = await response.json();
    if (data.length > 0) {
        return { lat: data[0].lat, lon: data[0].lon };
    }
    else {
        throw new Error("City not found");
    }
}

async function getWeatherForecast(city) {
    try {
        const { lat, lon } = await getCityCoordinates(city);
        const weatherUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
        const response = await fetch(weatherUrl);
        const data = await response.json();
        
        const dailyData = {};
        data.list.forEach((entry) => {
            const date = entry.dt_txt.split(" ")[0];
            if (!dailyData[date]) {
                dailyData[date] = entry;
            }
        });

        displayForecast(Object.values(dailyData));
    }
    catch (error) {
        console.error("Error:", error);
    }
}

function displayForecast(forecastData) {
    forecastContainer.innerHTML = "";
    document.getElementById("city-container").innerText = city;

    forecastData.forEach((day) => {
        const date = new Date(day.dt * 1000);
        const formattedDate = String(date.getDate()).padStart(2, "0") + "." + String(date.getMonth() + 1).padStart(2, "0");
        const temp = Math.round(day.main.temp);
        const formattedTemp = (temp > 0 ? "+" : "") + temp; 
        const icon = `https://openweathermap.org/img/wn/${day.weather[0].icon}.png`;
        const description = day.weather[0].description;

        const card = document.createElement("div");
        card.classList.add("weather-card");
        card.innerHTML = `
            <div class="date"><h3>${formattedDate}</h3></div>
            <img src="${icon}" class="weather-icon" alt="${description}">
            <p>${formattedTemp}°C</p>
        `;
        forecastContainer.appendChild(card);
    });
}

getWeatherForecast(city);

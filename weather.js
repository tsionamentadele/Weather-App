const cityInput = document.querySelector("#city-input");
const cityNameEl = document.querySelector("#city-name");
const temperatureEl = document.querySelector("#temperature");
const descriptionEl = document.querySelector("#description");
const getWeatherBtn = document.querySelector("#get-weather");

async function getWeather(city) {
  const apiKey = "6b2a626d9932c6355a2993f76d5b7bec";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  console.log("Fetching weather data...");

  cityNameEl.textContent = "";
  temperatureEl.textContent = "";
  descriptionEl.textContent = "";
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log("Weather data:", data);

    if (data.cod !== 200) {
      cityNameEl.textContent = "City not found.";
      temperatureEl.textContent = "";
      descriptionEl.textContent = "";
      return;
    }

    cityNameEl.textContent = data.name;
    temperatureEl.textContent = `${data.main.temp} °C`;
    descriptionEl.textContent = data.weather[0].description;
    cityInput.value=""
  } catch (error) {
    console.error("Error fetching weather:", error);
    cityNameEl.textContent = "Failed to load weather data.";
  }
}

getWeatherBtn.addEventListener("click", function () {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  } else {
    cityNameEl.textContent = "Please enter a city name.";
  }
});
cityInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
              
        const inputValue = cityInput.value.trim();
        getWeather(inputValue)
    }
});


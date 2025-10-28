const apiKey = "336ba940413b23b47c28b2f31a51e7fd";
const temperature = document.getElementById("Temperature");
const wind = document.getElementById("wind");
const clouds = document.getElementById("clouds");
const weather = document.getElementById("weather");
const searchBtn = document.getElementById("SearchBtn");
const input = document.getElementById("input");
const loader = document.getElementById("loader");

async function searchWeather() {
  const cityName = input.value.trim();
  input.value="";

  temperature.innerHTML = "";
  wind.innerHTML = "";
  clouds.innerHTML = "";
  weather.innerHTML = "";
  temperature.classList.remove("error");

  if (cityName === "") {
    temperature.innerText = "Please enter a city name.";
    return;
  }

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    cityName
  )}&APPID=${apiKey}&units=metric`;

  try {
    loader.style.display = "block";

    const response = await fetch(apiUrl);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("City not found.try again.");
      } else {
        throw new Error("An error occurred while fetching the data.");
      }
    }

    const file = await response.json();

    temperature.innerText = `Temperature: ${file.main.temp} °C`;
    wind.innerText = `wind Speed: ${file.wind.speed} m/s`;
    clouds.innerText = `Cloudiness: ${file.clouds.all}%`;
    weather.innerText = `weather: ${file.weather[0].description}`;

  } catch (err) {
    console.error("Error:", err);
    temperature.innerHTML = `<span class="error">${err.message}</span>`;
    wind.innerText = "";
    clouds.innerText = "";
    weather.innerText = "";
  } finally {
    loader.style.display = "none";
  }
}

searchBtn.addEventListener("click", searchWeather);

input.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    searchWeather();
}
});

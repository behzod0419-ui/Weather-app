const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityEl = document.getElementById("city");
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

const API_KEY = "1334022143fd0c0a735e19340379a7ce";

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value.trim();

  if (!city) return;

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    cityEl.textContent = data.name;
    tempEl.textContent = Math.round(data.main.temp) + "°C";
    conditionEl.textContent = data.weather[0].main;
    humidityEl.textContent = data.main.humidity + "%";
    windEl.textContent = data.wind.speed + " km/h";

    updateWeatherIcon(data.weather[0].main);
    updateBackground(data.weather[0].main);

  } catch (error) {
    alert(error.message);
  }
}

function updateWeatherIcon(condition) {
  if (condition === "Clear") weatherIcon.textContent = "☀️";
  else if (condition === "Clouds") weatherIcon.textContent = "☁️";
  else if (condition === "Rain") weatherIcon.textContent = "🌧️";
  else if (condition === "Snow") weatherIcon.textContent = "❄️";
  else weatherIcon.textContent = "🌤️";
}

function updateBackground(condition) {
  if (condition === "Clear") {
    document.body.style.background =
      "linear-gradient(-45deg,#f59e0b,#f97316,#fb7185,#facc15)";
  } else if (condition === "Rain") {
    document.body.style.background =
      "linear-gradient(-45deg,#0f172a,#334155,#1e293b,#475569)";
  } else if (condition === "Clouds") {
    document.body.style.background =
      "linear-gradient(-45deg,#64748b,#94a3b8,#475569,#cbd5e1)";
  } else if (condition === "Snow") {
    document.body.style.background =
      "linear-gradient(-45deg,#dbeafe,#93c5fd,#bfdbfe,#e0f2fe)";
  }
}
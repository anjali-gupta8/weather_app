const apiKey = "6977bf18406f23d7f432879def38f0cf";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherBox = document.getElementById("weatherBox");
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");
const icon = document.getElementById("icon");
const error = document.getElementById("error");

searchBtn.addEventListener("click", getWeather);

function getWeather() {
  const city = cityInput.value.trim();
  if (city === "") {
    error.textContent = "Please enter a city name!";
    weatherBox.style.display = "none";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then(data => {
      error.textContent = "";
      cityName.textContent = `${data.name}, ${data.sys.country}`;
      temp.textContent = `${Math.round(data.main.temp)}°C`;
      desc.textContent = data.weather[0].description;
      const iconCode = data.weather[0].icon;
      icon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

      weatherBox.style.display = "block";
    })
    .catch(() => {
      error.textContent = "City not found. Try again!";
      weatherBox.style.display = "none";
    });
}
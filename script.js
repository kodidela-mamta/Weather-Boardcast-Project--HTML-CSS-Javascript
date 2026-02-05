document.getElementById("getWeatherBtn").addEventListener("click", function () {
  const city = document.getElementById("cityInput").value.trim();
  if (city) {
    getWeather(city);
  } else {
    alert("Please enter a city name");
  }
});

async function getWeather(city) {
  const apiKey = "319d90ac1d246a1e85a73bec649f80b5"; // Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.cod === 200) {
      displayWeather(data);
    } else {
      alert("City not found or API error");
    }
  } catch (error) {
    console.error("Error fetching weather data:", error);
    alert(
      "Error fetching weather data. Check your internet connection or API key.",
    );
  }
}

function displayWeather(data) {
  document.getElementById("cityName").textContent =
    `${data.name}, ${data.sys.country}`;
  document.getElementById("temperature").textContent =
    `Temperature: ${data.main.temp}°C`;
  document.getElementById("description").textContent =
    `Description: ${data.weather[0].description}`;
  document.getElementById("humidity").textContent =
    `Humidity: ${data.main.humidity}%`;
  document.getElementById("windSpeed").textContent =
    `Wind Speed: ${data.wind.speed} m/s`;

  document.getElementById("weatherCard").style.display = "block";
}

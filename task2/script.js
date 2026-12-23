const cityInput = document.querySelector("#city");
const searchBtn = document.querySelector("#search");
const locateBtn = document.querySelector("#locate");
const result = document.querySelector("#result");

const weatherCodes = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  51: "Light drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  80: "Rain showers",
  95: "Thunderstorm",
};

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Request failed (status " + res.status + ")");
  }
  return res.json();
}

function friendlyMessage(error) {
  if (error instanceof TypeError) {
    return "Network error. Check your internet connection.";
  }
  return error.message;
}

function setBusy(isBusy) {
  searchBtn.disabled = isBusy;
  locateBtn.disabled = isBusy;
}
//b
function showLoading() {
  result.innerHTML = "";
  const box = document.createElement("div");
  box.className = "message loading";
  box.textContent = "Loading...";
  result.appendChild(box);
}

function showError(message) {
  result.innerHTML = "";
  const box = document.createElement("div");
  box.className = "message error";
  box.textContent = message;
  result.appendChild(box);
}

function showWeather(name, lat, lon, current) {
  result.innerHTML = "";

  const card = document.createElement("div");
  card.className = "card";

  const title = document.createElement("h2");
  title.textContent = name;

  const temp = document.createElement("p");
  temp.className = "temp";
  temp.textContent = current.temperature_2m + "°C";

  const rows = [
    ["Conditions", weatherCodes[current.weather_code] || "Unknown"],
    ["Wind", current.wind_speed_10m + " km/h"],
    ["Coordinates", lat.toFixed(2) + ", " + lon.toFixed(2)],
  ];

  card.append(title, temp);

  for (const [label, value] of rows) {
    const row = document.createElement("div");
    row.className = "row";

    const labelEl = document.createElement("span");
    labelEl.textContent = label;

    const valueEl = document.createElement("span");
    valueEl.textContent = value;

    row.append(labelEl, valueEl);
    card.appendChild(row);
  }

  result.appendChild(card);
}

async function fetchWeather(lat, lon) {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=" + lat +
    "&longitude=" + lon +
    "&current=temperature_2m,wind_speed_10m,weather_code";
  const data = await getJson(url);
  return data.current;
}

async function handleSearch() {
  const city = cityInput.value.trim();

  if (city === "") {
    showError("Please type a city name.");
    return;
  }

  showLoading();
  setBusy(true);

  try {
    const geoUrl =
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(city) + "&count=1";
    const geoData = await getJson(geoUrl);

    if (!geoData.results) {
      throw new Error("City not found. Try again.");
    }

    const place = geoData.results[0];
    const current = await fetchWeather(place.latitude, place.longitude);
    showWeather(
      place.name + ", " + place.country,
      place.latitude,
      place.longitude,
      current
    );
  } catch (error) {
    showError(friendlyMessage(error));
  } finally {
    setBusy(false);
  }
}

function handleLocate() {
  if (!navigator.geolocation) {
    showError("Geolocation is not supported by your browser.");
    return;
  }

  showLoading();
  setBusy(true);

  navigator.geolocation.getCurrentPosition(
    async function (position) {
      try {
        const { latitude, longitude } = position.coords;
        const current = await fetchWeather(latitude, longitude);
        showWeather("Your location", latitude, longitude, current);
      } catch (error) {
        showError(friendlyMessage(error));
      } finally {
        setBusy(false);
      }
    },
    function () {
      showError("Could not get your location. Please allow location access.");
      setBusy(false);
    }
  );
}

searchBtn.addEventListener("click", handleSearch);
locateBtn.addEventListener("click", handleLocate);
cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    handleSearch();
  }
});
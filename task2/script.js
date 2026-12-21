const cityInput =  document.querySelector("#city");
const searchBtn = document.querySelector("#search");
const result = document.querySelector("#result");

async function handelSearch(){
    const city =cityInput.value.trim();
    result.innerHTML = "";
    result.classList.remove("error");

    if(city === ""){
        result.textContent = "Please type a city name.";
        result.classList.add("error");
        return;
    }
    result.textContent="Loading...";
    try {
        const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(city) +
      "&count=1";
      const geoRes = await fetch(geoUrl);
      const geoData = await geoRes.json();
      if (!geoData.results) {
      throw new Error("City not found. Try again.");
      }
      const place = geoData.results[0];

      const wetherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" +
      place.latitude +
      "&longitude=" +
      place.longitude +
      "&current=temperature_2m,wind_speed_10m";
      const weatherRes = await fetch(weatherUrl);
      const weatherData = await weatherRes.json();

      showWeather(place, weatherData.current);
    }catch(error){
        result.textContent = error.message;
        result.classList.add("error");
    }
}

function showWeather(place, current){
    result.innerHTML = "";
    const card = document.childElement("div");
    card.className = "card";
    const title = document.createElement("h2");
    title.textContent= place.name + ", "+ place.country;
    const temp = document.createElement("p");
    temp.textContent= "Temperature: " + current.temperature_2m + "*C";
    const wind = document.createElement("p");
    wind.textContent="Coordinates: " + place.latitude + ", " + place.longitude;
    card.append(title, temp, wind, coords);
    result.appendChild(card);
}

searchBtn.addEventListener("click", handelSearch);
cityInput.addEventListener("keydown", function (event){
    if (event.key === "Enter"){
        handelSearch();
    }
});
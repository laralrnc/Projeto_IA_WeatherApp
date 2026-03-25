
import { getWeather } from "./api.js";
import { displayWeather } from "./ui.js";

const button = document.getElementById("searchBtn");

button.addEventListener("click", async () => {

    const city = document.getElementById("cityInput").value;

    if(!city){
        alert("Digite uma cidade.");
        return;
    }

    try {
        const weatherData = await getWeather(city);
        displayWeather(weatherData);
    } catch (error) {
        alert(error.message);
    }

});

// permitir buscar pressionando Enter
document.getElementById("cityInput").addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    button.click();
  }
});

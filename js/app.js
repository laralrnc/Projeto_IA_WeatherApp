import { getWeather } from "./api.js";
import { displayWeather, showLoading, hideLoading } from "./ui.js";

const button = document.getElementById("searchBtn");
const input = document.getElementById("cityInput");

function isValidCity(city){

    // permite apenas letras e espaços
    const regex = /^[A-Za-zÀ-ÿ\s]+$/;

    return regex.test(city);
}

async function searchWeather(){

    const city = input.value.trim();

    if(!city){
        alert("Por favor, digite o nome de uma cidade.");
        return;
    }

    if(!isValidCity(city)){
        alert("Digite apenas letras no nome da cidade.");
        return;
    }

    showLoading();

    try{

        const weatherData = await getWeather(city);
        displayWeather(weatherData);

    }catch(error){

        alert("Cidade não encontrada. Verifique a ortografia.");

    }

    hideLoading();
}

button.addEventListener("click", searchWeather);

input.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        searchWeather();
    }

});
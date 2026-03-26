import { getWeather } from "./api.js";
import { displayWeather, showLoading, hideLoading, clearWeather } from "./ui.js";

const button = document.getElementById("searchBtn");
const input = document.getElementById("cityInput");

/**
 * Valida se o nome da cidade contém apenas letras.
 */
function isValidCity(city){

const regex = /^[A-Za-zÀ-ÿ\s]+$/;

return regex.test(city);

}

/**
 * Controla o fluxo da busca do clima.
 */
async function searchWeather(){

const city = input.value.trim();

if(!city){

alert("Digite o nome de uma cidade");
return;

}

if(!isValidCity(city)){

alert("Digite apenas letras no nome da cidade");
return;

}

clearWeather();
showLoading();

try{

const weather = await getWeather(city);

displayWeather(weather);

}catch(error){

alert("Cidade não encontrada");

}

hideLoading();

}

button.addEventListener("click", searchWeather);

input.addEventListener("keypress", function(event){

if(event.key === "Enter"){
searchWeather();
}

});
/**
 * Valida se o nome da cidade contém apenas letras e espaços.
 * 
 * @function isValidCity
 * @param {string} city - Nome da cidade digitado pelo usuário.
 * 
 * @returns {boolean} Retorna true se o nome da cidade for válido,
 * caso contrário retorna false.
 */
import { getWeather } from "./api.js";
import { displayWeather, showLoading, hideLoading } from "./ui.js";

const button = document.getElementById("searchBtn");
const input = document.getElementById("cityInput");

function isValidCity(city){

const regex = /^[A-Za-zÀ-ÿ\s]+$/;

return regex.test(city);

}

/**
 * Controla o processo de busca do clima.
 * 
 * Passos executados:
 * 1. Obtém a cidade digitada pelo usuário.
 * 2. Valida a entrada.
 * 3. Chama a função getWeather para buscar os dados da API.
 * 4. Atualiza a interface com os dados retornados.
 * 5. Trata possíveis erros durante a requisição.
 * 
 * @async
 * @function searchWeather
 * 
 * @returns {Promise<void>}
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
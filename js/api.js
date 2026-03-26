/**
 * Busca informações meteorológicas de uma cidade utilizando a API Open-Meteo.
 * 
 * O processo ocorre em duas etapas:
 * 1. Busca as coordenadas geográficas da cidade utilizando a API de geocoding.
 * 2. Usa essas coordenadas para buscar os dados meteorológicos atuais.
 * 
 * @async
 * @function getWeather
 * @param {string} city - Nome da cidade informada pelo usuário.
 * 
 * @returns {Promise<Object>} Retorna um objeto contendo os dados do clima.
 * 
 * @returns {string} returns.city - Nome da cidade.
 * @returns {string} returns.country - País da cidade.
 * @returns {number} returns.latitude - Latitude da cidade.
 * @returns {number} returns.longitude - Longitude da cidade.
 * @returns {number} returns.temperature - Temperatura atual em °C.
 * @returns {number} returns.windspeed - Velocidade do vento em km/h.
 * 
 * @throws {Error} Lança erro caso a cidade não seja encontrada ou a API falhe.
 */
/**
 * Busca dados meteorológicos da cidade informada e de duas localizações próximas.
 * Utiliza a API de geocoding para obter coordenadas e depois consulta o clima.
 */

export async function getWeather(city){

const geoUrl =
`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

const geoResponse = await fetch(geoUrl);

if(!geoResponse.ok){
throw new Error("Erro ao buscar cidade");
}

const geoData = await geoResponse.json();

if(!geoData.results){
throw new Error("Cidade não encontrada");
}

const location = geoData.results[0];

const { latitude, longitude, name, country } = location;

async function fetchWeather(lat, lon){

const url =
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

const response = await fetch(url);

if(!response.ok){
throw new Error("Erro ao buscar clima");
}

const data = await response.json();

return data.current_weather;

}

const mainWeather = await fetchWeather(latitude, longitude);

const nearby1 = await fetchWeather(latitude + 0.5, longitude + 0.5);

const nearby2 = await fetchWeather(latitude - 0.5, longitude - 0.5);

return {

city: name,
country,

main: {
temperature: mainWeather.temperature,
windspeed: mainWeather.windspeed
},

nearby: [
{
latitude: latitude + 0.5,
longitude: longitude + 0.5,
temperature: nearby1.temperature
},
{
latitude: latitude - 0.5,
longitude: longitude - 0.5,
temperature: nearby2.temperature
}
]

};

}
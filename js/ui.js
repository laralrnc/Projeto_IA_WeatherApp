
/**
 * Exibe uma mensagem de carregamento enquanto os dados do clima estão sendo buscados.
 * Atualiza o elemento "loadingMessage" na interface.
 */
export function showLoading(){

document.getElementById("loadingMessage").textContent =
"Buscando clima...";

}

/**
 * Remove a mensagem de carregamento da interface após a conclusão da busca.
 */
export function hideLoading(){

document.getElementById("loadingMessage").textContent =
"";

}

/**
 * Atualiza a interface da aplicação com os dados meteorológicos retornados pela API.
 * 
 * @function displayWeather
 * @param {Object} data - Objeto contendo os dados do clima.
 * 
 * @param {string} data.city - Nome da cidade.
 * @param {string} data.country - País da cidade.
 * @param {number} data.temperature - Temperatura atual.
 * @param {number} data.windspeed - Velocidade do vento.
 * @param {number} data.latitude - Latitude da cidade.
 * @param {number} data.longitude - Longitude da cidade.
 */
export function displayWeather(data){

document.getElementById("cityName").textContent =
`${data.city}, ${data.country}`;

document.getElementById("temperature").textContent =
`${data.temperature}°C`;

document.getElementById("details").textContent =
`Vento: ${data.windspeed} km/h | Latitude: ${data.latitude} | Longitude: ${data.longitude}`;

}

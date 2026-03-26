/**
 * Exibe mensagem de carregamento.
 */
export function showLoading(){

document.getElementById("loadingMessage").textContent =
"Buscando clima...";

}

/**
 * Remove mensagem de carregamento.
 */
export function hideLoading(){

document.getElementById("loadingMessage").textContent = "";

}

/**
 * Limpa dados exibidos na interface antes de nova busca.
 */
export function clearWeather(){

document.getElementById("cityName").textContent = "";
document.getElementById("temperature").textContent = "";
document.getElementById("details").textContent = "";

}

/**
 * Atualiza a interface com os dados do clima.
 */
export function displayWeather(data){

document.getElementById("cityName").textContent =
`${data.city}, ${data.country}`;

document.getElementById("temperature").textContent =
`${data.main.temperature}°C`;

document.getElementById("details").innerHTML = `
Vento: ${data.main.windspeed} km/h <br><br>

Clima em áreas próximas:<br>

1️⃣ (${data.nearby[0].latitude}, ${data.nearby[0].longitude}) → ${data.nearby[0].temperature}°C<br>

2️⃣ (${data.nearby[1].latitude}, ${data.nearby[1].longitude}) → ${data.nearby[1].temperature}°C
`;

}

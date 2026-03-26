export function showLoading(){

document.getElementById("loadingMessage").textContent =
"Buscando clima...";

}

export function hideLoading(){

document.getElementById("loadingMessage").textContent =
"";

}

export function displayWeather(data){

document.getElementById("cityName").textContent =
`${data.city}, ${data.country}`;

document.getElementById("temperature").textContent =
`${data.temperature}°C`;

document.getElementById("details").textContent =
`Vento: ${data.windspeed} km/h | Latitude: ${data.latitude} | Longitude: ${data.longitude}`;

}

export function showLoading(){
    document.getElementById("loading").classList.remove("hidden");
}

export function hideLoading(){
    document.getElementById("loading").classList.add("hidden");
}

export function displayWeather(data){

    document.getElementById("weatherCard").classList.remove("hidden");

    document.getElementById("locationTitle").textContent =
        `${data.city}, ${data.country}`;

    document.getElementById("temperature").textContent =
        data.temperature + "°C";

    document.getElementById("wind").textContent =
        "Vento: " + data.windspeed + " km/h";

    document.getElementById("coordinates").textContent =
        `Latitude: ${data.latitude} | Longitude: ${data.longitude}`;
}


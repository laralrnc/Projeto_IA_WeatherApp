export function displayWeather(data) {

    const result = document.getElementById("result");

    result.innerHTML = `
        <h2>${data.city}, ${data.country}</h2>
        <p>Temperatura atual: ${data.temperature}°C</p>
    `;
}

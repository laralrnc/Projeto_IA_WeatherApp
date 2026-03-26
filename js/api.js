export async function getWeather(city){

    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    if(!geoData.results){
        throw new Error("Cidade não encontrada");
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();

    return {
        city: name,
        country: country,
        latitude: latitude,
        longitude: longitude,
        temperature: weatherData.current_weather.temperature,
        windspeed: weatherData.current_weather.windspeed
    };
}
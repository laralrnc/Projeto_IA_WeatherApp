export async function getWeather(city){

const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

const geoResponse = await fetch(geoURL);
const geoData = await geoResponse.json();

if(!geoData.results){
throw new Error("Cidade não encontrada");
}

const location = geoData.results[0];

const latitude = location.latitude;
const longitude = location.longitude;

const weatherURL =
`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

const weatherResponse = await fetch(weatherURL);
const weatherData = await weatherResponse.json();

return{

city: location.name,
country: location.country,
latitude: latitude,
longitude: longitude,
temperature: weatherData.current_weather.temperature,
windspeed: weatherData.current_weather.windspeed

};

}
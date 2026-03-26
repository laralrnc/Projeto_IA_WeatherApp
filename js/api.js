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
export async function getWeather(city) {

    try {

        // Buscar coordenadas da cidade
        const geocodeUrl =
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

        const geoResponse = await fetch(geocodeUrl);

        if (!geoResponse.ok) {
            throw new Error("Erro ao buscar dados da cidade.");
        }

        const geoData = await geoResponse.json();

        // Verificar se a cidade foi encontrada
        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("Cidade não encontrada.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Buscar clima usando as coordenadas
        const weatherUrl =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error("Erro ao buscar dados meteorológicos.");
        }

        const weatherData = await weatherResponse.json();

        // Retornar dados organizados
        return {
            city: location.name,
            country: location.country,
            latitude: latitude,
            longitude: longitude,
            temperature: weatherData.current_weather.temperature,
            windspeed: weatherData.current_weather.windspeed
        };

    } catch (error) {

        console.error("Erro na função getWeather:", error.message);

        throw error;

    }
}
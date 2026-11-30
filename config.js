// Central configuration. Values come from environment variables (or a local .env file).
// Real keys must never be committed - GitHub push protection will reject them.
try {
    process.loadEnvFile(".env") // built into Node >= 20.12, no dotenv needed
} catch (e) {
    // no .env file: rely on variables already set in the environment
}

module.exports = {
    port: process.env.PORT || 3000,
    mapboxToken: process.env.MAPBOX_TOKEN || "",
    weatherKey: process.env.WEATHER_KEY || "",
    mapboxUrl: process.env.MAPBOX_URL || "https://api.mapbox.com/geocoding/v5/mapbox.places/",
    weatherUrl: process.env.WEATHER_URL || "https://api.weatherapi.com/v1/current.json",
    timeout: 10000 // ms to wait for an external API
}

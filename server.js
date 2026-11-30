const app = require("./app")
const config = require("./config")

if (!config.mapboxToken || !config.weatherKey) {
    console.warn("Warning: MAPBOX_TOKEN and/or WEATHER_KEY are not set. Copy .env.example to .env and fill them in.")
}

app.listen(config.port, () => {
    console.log(`Weather app running at http://localhost:${config.port}`)
})

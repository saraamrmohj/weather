const request = require("request")
const config = require("../config")
const { AppError, networkError } = require("./errors")

// geocode(country, callback) -> callback(error, { country, latitude, longitude })
const geocode = (address, callback) => {
    const url =
        config.mapboxUrl + encodeURIComponent(address) + ".json" +
        "?types=country&limit=1&access_token=" + encodeURIComponent(config.mapboxToken)

    request({ url, json: true, timeout: config.timeout }, (error, response) => {
        if (error) {
            callback(networkError(error, "geocoding"), undefined)
        } else if (response.statusCode === 401 || response.statusCode === 403) {
            callback(new AppError("Geocoding service rejected the access token (invalid or missing).", 502), undefined)
        } else if (response.body && response.body.message) {
            callback(new AppError("Geocoding service error: " + response.body.message, 502), undefined)
        } else if (!response.body || !Array.isArray(response.body.features)) {
            callback(new AppError("Geocoding service returned an unexpected response.", 502), undefined)
        } else if (response.body.features.length === 0) {
            callback(new AppError(`Country not found: "${address}". Check the spelling and try again.`, 404), undefined)
        } else {
            const feature = response.body.features[0]
            callback(undefined, {
                country: feature.place_name,
                longitude: feature.center[0], // Mapbox order is [longitude, latitude]
                latitude: feature.center[1]
            })
        }
    })
}

module.exports = geocode

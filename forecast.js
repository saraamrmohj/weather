const request = require("request")
const config = require("../config")
const { AppError, networkError } = require("./errors")

// WeatherAPI error codes that mean "the key is the problem"
const KEY_ERRORS = [1002, 2006, 2007, 2008]

// forecast(latitude, longitude, callback) -> callback(error, { temperature, condition })
const forecast = (latitude, longitude, callback) => {
    const url =
        config.weatherUrl + "?key=" + encodeURIComponent(config.weatherKey) +
        "&q=" + latitude + "," + longitude

    request({ url, json: true, timeout: config.timeout }, (error, response) => {
        if (error) {
            callback(networkError(error, "weather"), undefined)
        } else if (response.body && response.body.error) {
            const e = response.body.error
            const prefix = KEY_ERRORS.includes(e.code) ? "Weather API key problem: " : "Weather service error: "
            callback(new AppError(prefix + e.message, 502), undefined)
        } else if (!response.body || !response.body.current) {
            callback(new AppError("Weather service returned an unexpected response.", 502), undefined)
        } else {
            callback(undefined, {
                temperature: response.body.current.temp_c,
                condition: response.body.current.condition.text
            })
        }
    })
}

module.exports = forecast

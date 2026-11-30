const express = require("express")
const geocode = require("./tools/geocode")
const forecast = require("./tools/forecast")

const router = express.Router()

// Pages (Handlebars)
router.get("/", (req, res) => {
    res.render("index", { title: "Weather App" })
})

// JSON API: GET /weather?address=<country>
router.get("/weather", (req, res) => {
    const address = typeof req.query.address === "string" ? req.query.address.trim() : ""

    if (!address) {
        return res.status(400).send({ error: "You must provide a country name." })
    }
    if (address.length > 80) {
        return res.status(400).send({ error: "Country name is too long." })
    }

    geocode(address, (error, location) => {
        if (error) {
            return res.status(error.status || 500).send({ error: error.message })
        }

        forecast(location.latitude, location.longitude, (error, weather) => {
            if (error) {
                return res.status(error.status || 500).send({ error: error.message })
            }

            res.send({
                country: location.country,
                latitude: location.latitude,
                longitude: location.longitude,
                temperature: weather.temperature,
                condition: weather.condition
            })
        })
    })
})

module.exports = router

const path = require("path")
const express = require("express")
const hbs = require("hbs")
const routes = require("./routes")

const app = express()

// Paths
const publicDirectory = path.join(__dirname, "../public")
const viewsPath = path.join(__dirname, "../templates/views")
const partialsPath = path.join(__dirname, "../templates/partials")

// Handlebars (views + partials)
app.set("view engine", "hbs")
app.set("views", viewsPath)
hbs.registerPartials(partialsPath)

// Static files + routes
app.use(express.static(publicDirectory))
app.use(routes)

// 404 for everything else (JSON for API-style paths, text otherwise)
app.use((req, res) => {
    res.status(404).send({ error: "Page not found" })
})

// Last-resort error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).send({ error: "Something went wrong on the server." })
})

module.exports = app

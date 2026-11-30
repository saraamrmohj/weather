// An error that knows which HTTP status the API should answer with.
class AppError extends Error {
    constructor(message, status) {
        super(message)
        this.name = "AppError"
        this.status = status
    }
}

// Maps a low-level `request` error (no response received) to a friendly AppError.
const networkError = (error, service) => {
    switch (error.code) {
        case "ENOTFOUND":
        case "EAI_AGAIN":
            return new AppError(`Cannot reach the ${service} service. Check the internet connection.`, 503)
        case "ETIMEDOUT":
        case "ESOCKETTIMEDOUT":
            return new AppError(`The ${service} service took too long to respond. Try again later.`, 504)
        default:
            return new AppError(`Unable to connect to the ${service} service.`, 503)
    }
}

module.exports = { AppError, networkError }

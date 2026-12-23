require('dotenv').config()

const express = require('express')
const cors = require('cors')
const router = require('./Router/route')

require('./Config/db')

const productServer = express()

productServer.use(cors())
productServer.use(express.json())

// Use routes
productServer.use(router)

// Home route
productServer.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Product server running successfully"
    })
})

// Invalid route handling
productServer.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API not found"
    })
})

// Global error handling
productServer.use((err, req, res, next) => {
    res.status(err.status || 500).json({
        success: false,
        message: err.status === 400
            ? "Invalid request"
            : "Internal server error"
    })
})

const PORT = process.env.PORT || 3000

productServer.listen(PORT, () => {
    console.log(`Product server running at port ${PORT}`)
})
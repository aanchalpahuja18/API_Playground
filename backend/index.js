const express = require('express');

const app = express();

require("dotenv").config();

const PORT = process.env.PORT || 6000;

const router = require("./route")

app.listen(PORT, () => {
    console.log("App is listening at PORT", PORT)
})

app.get("/", (req, res) => {
    res.send(`<h1>Welcome to the API Playground</h1>`)
})
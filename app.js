const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.json({
        application: "Azure CI/CD Pipeline",
        version: "1.0.0",
        environment: process.env.APP_ENV || "local",
        status: "running"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({ status: "healthy" });
});

module.exports = app;
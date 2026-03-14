import express, { Express } from "express";
import loanRoutes from "./api/v1/routes/loanRoute";

// Initialize Express application
const app: Express = express();

// Define a route
app.use("/api/v1", loanRoutes);

app.get("/", (req, res) => {
    res.send("Hello, World!");
});

app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

export default app;
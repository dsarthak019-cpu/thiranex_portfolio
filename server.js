
require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");

const app = express();

const PORT = process.env.PORT || 3000;

// MySQL database connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err.message);
        return;
    }

    console.log("MySQL connected successfully!");
});

// Serve frontend files
app.use(express.static("public"));

// API to fetch projects
app.get("/api/projects", (req, res) => {
    const sql = "SELECT * FROM projects";

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                error: "Unable to fetch projects"
            });
        }

        res.json(results);
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

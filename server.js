
require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");

const app = express();
const PORT = process.env.PORT || 3000;

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {
        minVersion: "TLSv1.2"
    }
});

app.use(express.static("public"));

app.get("/api/projects", (req, res) => {
    db.query("SELECT * FROM projects", (err, results) => {
        if (err) {
            console.error("Projects query failed:", err.message);
            return res.status(500).json({
                error: "Unable to fetch projects"
            });
        }

        res.json(results);
    });
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err.message);
    } else {
        console.log("TiDB connected successfully!");
    }

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});

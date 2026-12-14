const pool = require("./config/db");

pool.query("SELECT NOW()")
    .then((result) => {
        console.log("Database connection successful!");
        console.log(result.rows[0]);
    })
    .catch((error) => {
        console.error("Database connection failed:", error.message);
    })
    .finally(() => {
        pool.end();
    });
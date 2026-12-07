
const express = require("express");
const router = express.Router();

const db = require("../config/db");

router.get("/", (req, res) => {
    const sql = "SELECT * FROM foods";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching food items",
                error: err.message
            });
        }

        res.status(200).json(result);
    });
});

module.exports = router;
const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.query(
    "SELECT * FROM budget ORDER BY id DESC LIMIT 1",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

router.post("/", (req, res) => {
  const { amount } = req.body;

  db.query(
    "INSERT INTO budget(amount) VALUES(?)",
    [amount],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Budget Added",
      });
    }
  );
});

module.exports = router;
const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.query(
    "SELECT * FROM expenses ORDER BY id DESC",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

router.post("/", (req, res) => {
  const {
    expense_name,
    amount,
    category,
    expense_date,
  } = req.body;

  db.query(
    `INSERT INTO expenses
    (expense_name,amount,category,expense_date)
    VALUES(?,?,?,?)`,
    [
      expense_name,
      amount,
      category,
      expense_date,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Expense Added",
      });
    }
  );
});

router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM expenses WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Deleted",
      });
    }
  );
});

module.exports = router;
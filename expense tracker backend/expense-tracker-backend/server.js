const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const expenseRoutes = require("./routes/expenses");
const budgetRoutes = require("./routes/budget");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/expenses", expenseRoutes);
app.use("/budget", budgetRoutes);

app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});
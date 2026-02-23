const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const reportRoutes = require("./Routes/reportRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/reports", reportRoutes);

mongoose
  .connect("mongodb://localhost:27017/Disaster")
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

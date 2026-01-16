const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb+srv://admin:1234@cluster0.liophyr.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use("/", authRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

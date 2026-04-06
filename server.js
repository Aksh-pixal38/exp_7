const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/mernDB")
.then(() => console.log("✅ MongoDB Connected - server.js:13"))
.catch(err => console.log(err));

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("API Running...");
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000 - server.js:23");
});
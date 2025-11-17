const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const config = require("./config");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(config.MONGO_URL)
  .then(() => console.log("MongoDB Connected"));

app.use("/products", require("./routes/products"));
app.use("/admin", require("./routes/admin"));
app.use("/pay", require("./routes/payment"));

app.listen(3000, () => console.log("Server running on port 3000"));

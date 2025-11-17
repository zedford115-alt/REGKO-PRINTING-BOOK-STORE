const router = require("express").Router();
const multer = require("multer");
const Product = require("../models/Product");

const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), async (req, res) => {
  await Product.create({
    title: req.body.title,
    price: req.body.price,
    filePath: req.file.path
  });

  res.json({ message: "Upload successful!" });
});

module.exports = router;

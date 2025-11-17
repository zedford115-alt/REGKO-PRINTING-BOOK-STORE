const router = require("express").Router();
const axios = require("axios");
const config = require("../config");

router.post("/gcash", async (req, res) => {
  try {
    const payment = await axios.post(
      config.GCASH_API_URL,
      {
        amount: req.body.amount,
        description: "Book Template Purchase",
        currency: "PHP",
        redirect: {
          success: "https://yourwebsite.com/success",
          failed: "https://yourwebsite.com/failed"
        }
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-public-key": config.GCASH_PUBLIC_KEY
        }
      }
    );

    res.json({ link: payment.data.checkout_url });
  } catch (err) {
    res.json({ error: err.message });
  }
});

module.exports = router;

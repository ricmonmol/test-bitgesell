const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();
const DATA_PATH = path.join(__dirname, "../../data/items.json");

// GET /api/stats
router.get("/", (req, res, next) => {
  fs.readFile(DATA_PATH, (err, raw) => {
    if (err) return next(err);

    const items = JSON.parse(raw);
    // Intentional heavy CPU calculation
    // const stats = {
    //   total: items.length,
    //   averagePrice: items.reduce((acc, cur) => acc + cur.price, 0) / items.length
    // };
    if (items.length === 0) {
      return res.json({ total: 0, averagePrice: 0 });
    }

    let total = items.length;
    let totalPrice = 0;

    for (const item of items) {
      totalPrice += item.price;
    }
    const averagePrice = totalPrice / total;
    res.json({ total, averagePrice });
  });
});

module.exports = router;


const express = require("express");

const router = express.Router();

const {
  getPurchases,
  addPurchase,
} = require("../controllers/purchaseController");

router.get("/", getPurchases);

router.post("/", addPurchase);

module.exports = router;
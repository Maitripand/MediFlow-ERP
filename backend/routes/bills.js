const express = require("express");

const router = express.Router();

const {
    getBills,
    addBill,
    deleteBill
} = require("../controllers/billController");


// Get all bills
router.get("/", getBills);


// Add bill
router.post("/", addBill);

// Delete bill
router.delete("/:id", deleteBill);
module.exports = router;
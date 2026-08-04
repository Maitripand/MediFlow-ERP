const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all suppliers
router.get("/", (req, res) => {
  db.query(
    "SELECT * FROM suppliers ORDER BY id DESC",
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.json({
        success: true,
        data: result,
      });
    }
  );
});

// ADD supplier
router.post("/", (req, res) => {
  const {
    name,
    phone,
    email,
    address
  } = req.body;

  db.query(
    `INSERT INTO suppliers
    (name, phone, email, address)
    VALUES (?, ?, ?, ?)`,
    [name, phone, email, address],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.json({
        success: true,
        message: "Supplier Added Successfully",
        id: result.insertId,
      });
    }
  );
});

// UPDATE supplier
router.put("/:id", (req, res) => {
  const { id } = req.params;

  const {
    name,
    phone,
    email,
    address
  } = req.body;

  db.query(
    `UPDATE suppliers
     SET
     name=?,
     phone=?,
     email=?,
     address=?
     WHERE id=?`,
    [name, phone, email, address, id],
    (err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.json({
        success: true,
        message: "Supplier Updated Successfully",
      });
    }
  );
});

// DELETE supplier
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM suppliers WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.json({
        success: true,
        message: "Supplier Deleted Successfully",
      });
    }
  );
});

module.exports = router;
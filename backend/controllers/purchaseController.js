const db = require("../db");

// ======================
// Get All Purchases
// ======================
const getPurchases = (req, res) => {
  const sql = `
    SELECT *
    FROM purchases
    ORDER BY purchaseDate DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch purchases",
      });
    }

    res.json({
      success: true,
      data: result,
    });
  });
};


// ======================
// Add Purchase
// ======================
const addPurchase = (req, res) => {
  console.log("BACKEND RECEIVED:", req.body);

  const {
    supplierId,
    supplierName,
    medicineId,
    medicineName,
    quantity,
    purchasePrice,
    total,
    isNewMedicine,
  } = req.body;

  const sql = `
    INSERT INTO purchases
    (
      supplierId,
      supplierName,
      medicineId,
      medicineName,
      quantity,
      purchasePrice,
      total
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      supplierId,
      supplierName,
      medicineId,
      medicineName,
      quantity,
      purchasePrice,
      total,
    ],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          success: false,
          message: "Failed to add purchase",
        });
      }

      // New medicine already has the correct stock
      if (isNewMedicine) {
        return res.json({
          success: true,
          message: "Purchase Added Successfully",
        });
      }

      // Existing medicine → increase stock
      const updateStockSql = `
        UPDATE medicines
        SET stock = stock + ?,
            purchasePrice = ?
        WHERE id = ?
      `;

      db.query(
        updateStockSql,
        [quantity, purchasePrice, medicineId],
        (err2) => {
          if (err2) {
            console.log(err2);
            return res.status(500).json({
              success: false,
              message: "Purchase added but stock update failed",
            });
          }

          res.json({
            success: true,
            message: "Purchase Added Successfully",
          });
        }
      );
    }
  );
};

module.exports = {
  getPurchases,
  addPurchase,
};
const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all medicines
router.get("/", (req, res) => {
    const sql = "SELECT * FROM medicines ORDER BY id DESC";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch medicines",
                error: err.message
            });
        }

        res.json({
            success: true,
            data: result
        });
    });
});

// ADD medicine
router.post("/", (req, res) => {
    const {
        name,
        category,
        company,
        batchNo,
        purchasePrice,
        sellingPrice,
        stock,
        expiry
    } = req.body;

    const sql = `
        INSERT INTO medicines
        (name, category, company, batchNo, purchasePrice, sellingPrice, stock, expiry)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            name,
            category,
            company,
            batchNo,
            purchasePrice,
            sellingPrice,
            stock,
            expiry
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Failed to add medicine",
                    error: err.message
                });
            }

            res.json({
    success: true,
    message: "Medicine Added Successfully",
    data: {
        id: result.insertId,
        name,
        category,
        company,
        batchNo,
        purchasePrice,
        sellingPrice,
        stock,
        expiry
    }
});
        }
    );
});
// UPDATE medicine
router.put("/:id", (req, res) => {

    const { id } = req.params;

    const {
        name,
        category,
        company,
        batchNo,
        purchasePrice,
        sellingPrice,
        stock,
        expiry
    } = req.body;

    const sql = `
        UPDATE medicines
        SET
        name=?,
        category=?,
        company=?,
        batchNo=?,
        purchasePrice=?,
        sellingPrice=?,
        stock=?,
        expiry=?
        WHERE id=?
    `;

    db.query(
        sql,
        [
            name,
            category,
            company,
            batchNo,
            purchasePrice,
            sellingPrice,
            stock,
            expiry,
            id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                message: "Medicine Updated Successfully"
            });

        }
    );

});
// DELETE medicine
router.delete("/:id", (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM medicines WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to delete medicine",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Medicine not found"
            });
        }

        res.json({
            success: true,
            message: "Medicine Deleted Successfully"
        });

    });

});

module.exports = router;
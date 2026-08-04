const db = require("../db");


// ======================
// Get All Customers
// ======================

const getCustomers = (req, res) => {

    const sql = `
    SELECT 
        c.id,
        c.name,
        c.phone,
        COUNT(b.id) AS totalBills,
        IFNULL(SUM(b.total),0) AS totalAmount,
        MAX(b.billDate) AS lastPurchase

    FROM customers c

    LEFT JOIN bills b
    ON c.id = b.customerId

    GROUP BY c.id

    ORDER BY c.id DESC
    `;


    db.query(sql, (err, result)=>{

        if(err){

            console.log(err);

            return res.status(500).json({
                success:false,
                message:"Failed to fetch customers"
            });

        }


        res.json({
            success:true,
            data:result
        });


    });

};


// Add customer
const addCustomer = (req, res) => {

    const {
        name,
        phone
    } = req.body;


    const sql = `
        INSERT INTO customers
        (
            name,
            phone
        )
        VALUES (?,?)
    `;


    db.query(
        sql,
        [
            name,
            phone
        ],
        (err,result)=>{

            if(err){
                console.log(err);

                return res.status(500).json({
                    success:false,
                    message:"Customer add failed"
                });
            }


            res.json({
                success:true,
                message:"Customer added successfully",
                id:result.insertId
            });

        }
    );

};



// Delete customer
const deleteCustomer = (req,res)=>{

    const id = req.params.id;


    db.query(
        `
        DELETE FROM customers
        WHERE id=?
        `,
        [id],
        (err)=>{

            if(err){
                console.log(err);

                return res.status(500).json({
                    success:false,
                    message:"Delete failed"
                });
            }


            res.json({
                success:true,
                message:"Customer deleted"
            });

        }
    );

};



module.exports = {
    getCustomers,
    addCustomer,
    deleteCustomer
};
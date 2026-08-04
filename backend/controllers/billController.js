const db = require("../db");


// ======================
// Get All Bills
// ======================
const getBills = (req, res) => {

    const sql = `
        SELECT *
        FROM bills
        ORDER BY billDate DESC
    `;


    db.query(sql, (err, bills) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success:false,
                message:"Failed to fetch bills"
            });
        }


        const promises = bills.map((bill)=>{

            return new Promise((resolve,reject)=>{

                db.query(
                    `
                    SELECT *
                    FROM bill_items
                    WHERE billId = ?
                    `,
                    [bill.id],
                    (err,items)=>{

                        if(err){
                            reject(err);
                        }
                        else{

                            bill.items = items || [];

                            resolve(bill);

                        }

                    }
                );

            });

        });


        Promise.all(promises)
        .then(result=>{

            res.json({
                success:true,
                data:result
            });

        })
        .catch(error=>{

            console.log(error);

            res.status(500).json({
                success:false,
                message:"Failed loading items"
            });

        });


    });

};





// ======================
// Add Bill
// ======================
const addBill = (req, res) => {


    const {
        invoiceNo,
        customerId,
        customerName,
        customerPhone,
        total,
        discount,
        gst,
        paymentMethod,
        items
    } = req.body;
console.log("Request Body:", req.body);
console.log("Invoice No:", invoiceNo);


    // Check customer exists

    db.query(
        `
        SELECT id
        FROM customers
        WHERE phone = ?
        `,
        [customerPhone],
        (err, customerResult)=>{


            if(err){

                console.log(err);

                return res.status(500).json({
                    success:false,
                    message:"Customer check failed"
                });

            }



            const insertBill = (finalCustomerId)=>{


                const billSql = `
                INSERT INTO bills
                (
                    invoiceNo,
                    customerId,
                    customerName,
                    customerPhone,
                    total,
                    discount,
                    gst,
                    paymentMethod
                )
                VALUES (?,?,?,?,?,?,?,?)
                `;



                db.query(
                    billSql,
                    [
                        invoiceNo,
                        finalCustomerId,
                        customerName,
                        customerPhone,
                        total,
                        discount || 0,
                        gst || 0,
                        paymentMethod || "Cash"
                    ],
                    (err,result)=>{


                        if(err){

                            console.log(err);

                            return res.status(500).json({
                                success:false,
                                message:"Bill creation failed"
                            });

                        }



                        const billId =
                        result.insertId;



                        const itemValues =
                        items.map(item=>[
                            billId,
                            item.medicineId,
                            item.medicineName,
                            item.quantity,
                            item.price,
                            item.total
                        ]);



                        db.query(
                            `
                            INSERT INTO bill_items
                            (
                                billId,
                                medicineId,
                                medicineName,
                                quantity,
                                price,
                                total
                            )
                            VALUES ?
                            `,
                            [itemValues],
                            (err2)=>{


                                if(err2){

                                    console.log(err2);

                                    return res.status(500).json({
                                        success:false,
                                        message:"Bill items failed"
                                    });

                                }




                                const updatePromises =
                                items.map(item=>{

                                    return new Promise((resolve,reject)=>{


                                        db.query(
                                            `
                                            UPDATE medicines
                                            SET stock = stock - ?
                                            WHERE id = ?
                                            `,
                                            [
                                                item.quantity,
                                                item.medicineId
                                            ],
                                            (err3)=>{

                                                if(err3){
                                                    reject(err3);
                                                }
                                                else{
                                                    resolve();
                                                }

                                            }
                                        );


                                    });


                                });




                                Promise.all(updatePromises)
                                .then(()=>{


                                    res.json({

                                        success:true,

                                        message:"Bill Added Successfully",

                                        billId

                                    });


                                })
                                .catch(error=>{


                                    console.log(error);


                                    res.status(500).json({

                                        success:false,

                                        message:"Stock update failed"

                                    });


                                });



                            }
                        );


                    }
                );

            };





            // Customer exists
            if(customerResult.length > 0){


                insertBill(
                    customerResult[0].id
                );


            }
            else{


                // Create new customer

                db.query(
                    `
                    INSERT INTO customers
                    (
                        name,
                        phone
                    )
                    VALUES (?,?)
                    `,
                    [
                        customerName,
                        customerPhone
                    ],
                    (err2,newCustomer)=>{


                        if(err2){

                            console.log(err2);

                            return res.status(500).json({
                                success:false,
                                message:"Customer creation failed"
                            });

                        }


                        insertBill(
                            newCustomer.insertId
                        );


                    }
                );


            }


        }
    );


};





// ======================
// Delete Bill
// ======================
const deleteBill = (req, res) => {


    const billId = req.params.id;



    db.query(
        `
        DELETE FROM bill_items
        WHERE billId = ?
        `,
        [billId],
        (err)=>{


            if(err){

                console.log(err);

                return res.status(500).json({
                    success:false,
                    message:"Failed to delete bill items"
                });

            }



            db.query(
                `
                DELETE FROM bills
                WHERE id = ?
                `,
                [billId],
                (err2)=>{


                    if(err2){

                        console.log(err2);

                        return res.status(500).json({
                            success:false,
                            message:"Failed to delete bill"
                        });

                    }



                    res.json({

                        success:true,

                        message:"Bill deleted successfully"

                    });



                }
            );


        }
    );


};





module.exports = {

    getBills,

    addBill,

    deleteBill

};
/* CREATE Product */
const {Router}=require("express");
const {db}=require("./../db");
const ProductRouter=Router();

ProductRouter.post("/", (req, res) => {
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;

    const sql = `
        INSERT INTO Products
        (ProductName, Price, StockQuantity, SupplierID)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [ProductName, Price, StockQuantity, SupplierID], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Product Added", id: result.insertId });
    });
});


/* READ Products + Supplier Name */
ProductRouter.get("/", (req, res) => {
    const sql = `
        SELECT p.*, s.SupplierName
        FROM Products p
        LEFT JOIN Suppliers s
        ON p.SupplierID = s.SupplierID
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});


/* UPDATE Product */
ProductRouter.put("/:id", (req, res) => {
    const id = req.params.id;
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;

    const sql = `
        UPDATE Products
        SET ProductName=?, Price=?, StockQuantity=?, SupplierID=?
        WHERE ProductID=?
    `;

    db.query(sql, [ProductName, Price, StockQuantity, SupplierID, id], (err) => {
        if (err) return res.status(500).json(err);
        res.json("Product Updated");
    });
});


/* DELETE Product */
ProductRouter.delete("/:id", (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM Products WHERE ProductID=?", [id], (err) => {
        if (err) return res.status(500).json(err);
        res.json("Product Deleted");
    });
});

module.exports={ProductRouter}
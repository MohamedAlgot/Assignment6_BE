/* CREATE Supplier */

const {Router}=require("express");
const {db}=require("./../db");

const suppliersRouter=Router();

suppliersRouter.post("/", (req, res) => {
    const { SupplierName } = req.body;

    const sql = "INSERT INTO Suppliers (SupplierName) VALUES (?)";

    db.query(sql, [SupplierName], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Supplier Added", id: result.insertId });
    });
});


/* READ Suppliers */
suppliersRouter.get("/", (req, res) => {
    db.query("SELECT * FROM Suppliers", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});


/* UPDATE Supplier */
suppliersRouter.put("/:id", (req, res) => {
    const id = req.params.id;
    const { SupplierName } = req.body;

    const sql = "UPDATE Suppliers SET SupplierName=? WHERE SupplierID=?";

    db.query(sql, [SupplierName, id], (err) => {
        if (err) return res.status(500).json(err);
        res.json("Supplier Updated");
    });
});


/* DELETE Supplier */
suppliersRouter.delete("/:id", (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM Suppliers WHERE SupplierID=?", [id], (err) => {
        if (err) return res.status(500).json(err);
        res.json("Supplier Deleted");
    });
});

module.exports={suppliersRouter};
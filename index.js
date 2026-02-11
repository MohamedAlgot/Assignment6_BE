// // Part 3

// const express = require("express");
// const mysql = require("mysql2");
// const app = express();
// const port = 3000;
// const connection = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   port: 3306,
//   password: "",
//   database: "retail_store",
// });

// app.post("/product", express.json(), (req, res, next) => {
//   const { ProductName, Price, StockQuantity, SupplierID } = req.body;
//   const query = `INSERT INTO product VALUES( null,"${ProductName}", ${Price}, ${StockQuantity},${SupplierID})`;

//   connection.execute(query, (err, result) => {
//     if (err) {
//       res.status(500).json({ massage: "Error" });
//     } else {
//       res.status(200).json({ message: "ok", productId: result.insertId });
//     }
//   });
// });

// connection.connect((err) => {
//   if (err) {
//     return console.log(" the faild is connect");
//   }
//   console.log("The connection succeeded");
// });

// app.listen(port, () => {
//   console.log("port ==", port);
// });

///////////////////////////////////////////////////////////////////////////////
//Code Data_Base
//1

// CREATE DATABASE IF NOT EXISTS retail_store;
// USE retail_store;

// CREATE TABLE Suppliers (
//     SupplierID INT AUTO_INCREMENT PRIMARY KEY,
//     SupplierName VARCHAR(255),
//     ContactNumber VARCHAR(20)
// );

// CREATE TABLE Products (
//     ProductID INT AUTO_INCREMENT PRIMARY KEY,
//     ProductName VARCHAR(255),
//     Price DECIMAL(10,2),
//     StockQuantity INT,
//     SupplierID INT,
//     FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
// );

//2
// ALTER TABLE Products
// ADD Category VARCHAR(100);
///////////////////////////////////////////////
//3
// ALTER TABLE Products
// DROP COLUMN Category;
//4
// ALTER TABLE Suppliers
// MODIFY ContactNumber VARCHAR(15);
//5

// ALTER TABLE Products
// MODIFY ProductName VARCHAR(255) NOT NULL;

/////////////////////////////////////////////////////
//Q6
const express = require("express");
const {connectionDB,db}=require("./db");
const {ProductRouter,suppliersRouter}=require("./modules")
connectionDB();
const app = express();
app.use(express.json());
app.use("/products",ProductRouter);
app.use("/suppliers",suppliersRouter);







/* ================= SERVER ================= */

app.listen(3000, () => {
    console.log("Server running on port 3000");
});


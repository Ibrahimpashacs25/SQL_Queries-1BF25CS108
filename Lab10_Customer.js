// LAB 10 - CUSTOMER DATABASE
// Run database queries in mongosh. Export/import commands are in README.md.

use CustomerDB;

db.Customers.insertMany([
  {Cust_id: 1, Acc_Bal: 1500, Acc_Type: "Z"},
  {Cust_id: 2, Acc_Bal: 900, Acc_Type: "A"},
  {Cust_id: 3, Acc_Bal: 1800, Acc_Type: "Z"},
  {Cust_id: 4, Acc_Bal: 700, Acc_Type: "B"},
  {Cust_id: 5, Acc_Bal: 1300, Acc_Type: "Z"}
]);

// Q1: Display all customers
db.Customers.find();

// Q2: Total balance for account type Z, grouped by customer, where total > 1200
db.Customers.aggregate([
  {$match: {Acc_Type: "Z"}},
  {$group: {_id: "$Cust_id", totalBalance: {$sum: "$Acc_Bal"}}},
  {$match: {totalBalance: {$gt: 1200}}}
]);

// Q3: Minimum and maximum balance per customer
db.Customers.aggregate([
  {$group: {
    _id: "$Cust_id",
    minimumBalance: {$min: "$Acc_Bal"},
    maximumBalance: {$max: "$Acc_Bal"}
  }}
]);

// Q4/Q5: Export, drop and import are performed with mongoexport/mongoimport.
// See README.md for the Windows CMD commands.

// LAB 11 - STUDENT DATABASE
// Run database queries in mongosh. Export/import commands are in README.md.

use Student;

db.Students.insertMany([
  {Rollno: 10, StudentName: "ABC", Age: 20, ContactNo: "9876543210", "Email-Id": "abc10@example.com"},
  {Rollno: 11, StudentName: "ABC", Age: 21, ContactNo: "9876543211", "Email-Id": "abc11@example.com"},
  {Rollno: 12, StudentName: "DEF", Age: 19, ContactNo: "9876543212", "Email-Id": "def12@example.com"},
  {Rollno: 13, StudentName: "GHI", Age: 22, ContactNo: "9876543213", "Email-Id": "ghi13@example.com"},
  {Rollno: 14, StudentName: "JKL", Age: 20, ContactNo: "9876543214", "Email-Id": "jkl14@example.com"}
]);

// Q1: Display all students
db.Students.find();

// Q2: Update Email-Id for Rollno 10
db.Students.updateOne(
  {Rollno: 10},
  {$set: {"Email-Id": "newabc10@example.com"}}
);

// Q3: Replace student name ABC with FEM for Rollno 11
db.Students.updateOne(
  {Rollno: 11, StudentName: "ABC"},
  {$set: {StudentName: "FEM"}}
);

// Q4/Q5: Export, drop and import are performed with mongoexport/mongoimport.
// See README.md for the Windows CMD commands.

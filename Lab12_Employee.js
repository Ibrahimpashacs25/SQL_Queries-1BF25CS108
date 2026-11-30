// LAB 12 - EMPLOYEE DATABASE
// Run database queries in mongosh. Export/import commands are in README.md.

use Employee;

db.employees.insertMany([
  {EmpId: 10, Name: "Asha", Dept: "IT", Salary: 65000, Age: 26, Email: "asha@example.com"},
  {EmpId: 11, Name: "ABC", Dept: "HR", Salary: 42000, Age: 29, Email: "abc@example.com"},
  {EmpId: 12, Name: "Ravi", Dept: "IT", Salary: 72000, Age: 32, Email: "ravi@example.com"},
  {EmpId: 13, Name: "Meera", Dept: "Finance", Salary: 55000, Age: 35, Email: "meera@example.com"},
  {EmpId: 14, Name: "Kiran", Dept: "HR", Salary: 28000, Age: 24, Email: "kiran@example.com"},
  {EmpId: 15, Name: "Nisha", Dept: "IT", Salary: 51000, Age: 27, Email: "nisha@example.com"}
]);

// Q1: Display all employees
db.employees.find();

// Q2: Project Name and Dept, hiding _id
db.employees.find({}, {Name: 1, Dept: 1, _id: 0});

// Q3: IT employees with salary > 50000
db.employees.find({Dept: "IT", Salary: {$gt: 50000}});

// Q4: Age 25-35 and department IT or HR, sorted by salary descending
db.employees.find(
  {Age: {$gte: 25, $lte: 35}, Dept: {$in: ["IT", "HR"]}}
).sort({Salary: -1});

// Q5: Top 3 salaries
db.employees.find().sort({Salary: -1}).limit(3);

// Q6: Update email for EmpId 10 and increase IT salaries by 5000
db.employees.updateOne(
  {EmpId: 10},
  {$set: {Email: "asha.updated@example.com"}}
);
db.employees.updateMany(
  {Dept: "IT"},
  {$inc: {Salary: 5000}}
);

// Q7: Change ABC to FEM for EmpId 11; delete employees with salary < 30000
db.employees.updateOne(
  {EmpId: 11, Name: "ABC"},
  {$set: {Name: "FEM"}}
);
db.employees.deleteMany({Salary: {$lt: 30000}});

// Q8: Count, average and maximum salary per department; show average > 50000
db.employees.aggregate([
  {$group: {
    _id: "$Dept",
    employeeCount: {$sum: 1},
    averageSalary: {$avg: "$Salary"},
    maximumSalary: {$max: "$Salary"}
  }},
  {$match: {averageSalary: {$gt: 50000}}}
]);

// Q9: Export, drop and import are performed with mongoexport/mongoimport.
// See README.md for the Windows CMD commands.

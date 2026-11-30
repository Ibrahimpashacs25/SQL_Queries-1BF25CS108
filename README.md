# MongoDB Lab Programs (Labs 9-12)

These are JavaScript files containing MongoDB Shell (`mongosh`) commands.

## How to use
1. Open MongoDB Compass and connect to `localhost:27017`.
2. Open a Shell tab.
3. Open the required `.js` file in a text editor.
4. Copy its commands into the Shell and run them in order.

**Note:** The files use example records so the programs are self-contained. If you already inserted records in your lab databases, do not rerun the `insertMany()` sections unless you intend to add duplicate sample records. Field names and collection names should match the ones used in your actual lab execution.

## Export/import on Windows
Run these in Windows Command Prompt, not inside `mongosh`.

Examples (change paths if your files are stored elsewhere):

```bat
mongoexport --db=CustomerDB --collection=Customers --out="%USERPROFILE%\\Documents\\Customers.json" --jsonArray
mongoimport --db=CustomerDB --collection=Customers --type=csv --headerline --file="%USERPROFILE%\\Documents\\Customers.csv"
```

For Student and Employee, replace database, collection, and file names as appropriate. To export CSV, add `--type=csv --fields=Rollno,StudentName,Age,ContactNo,Email-Id` (Student) or `--fields=EmpId,Name,Dept,Salary,Age,Email` (Employee). Export/import tools must be installed (MongoDB Database Tools).

## Important
The example documents are for demonstration and may not be identical to the exact records you entered during your lab. Check the field and collection names against your lab sheet before submission.

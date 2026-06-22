// Create Database
use("CollegeDB");

// Insert Student Admissions
db.students.insertMany([
  {
    rollNo: 101,
    name: "Varshitha",
    course: "B.Tech",
    age: 18,
    email: "varshitha@gmail.com"
  },
  {
    rollNo: 102,
    name: "Rahul",
    course: "BCA",
    age: 19,
    email: "rahul@gmail.com"
  }
]);

// Display All Students
print("All Students:");
printjson(db.students.find().toArray());

// Search Student by Roll Number
print("Search Student:");
printjson(db.students.findOne({ rollNo: 101 }));

// Update Student Course
db.students.updateOne(
  { rollNo: 102 },
  { $set: { course: "B.Sc Computer Science" } }
);

print("After Update:");
printjson(db.students.findOne({ rollNo:
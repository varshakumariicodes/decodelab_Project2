const express = require("express");
const app = express();

app.use(express.json());

let students = [
  {
    id: 1,
    name: "Ansh",
    email: "ansh@gmail.com",
    course: "CSE"
  }
];

// Home API
app.get("/", (req, res) => {
  res.send("Welcome to Student Management API");
});

// GET All Students
app.get("/students", (req, res) => {
  res.json(students);
});

// GET Student By ID
app.get("/students/:id", (req, res) => {

  const student = students.find(
    s => s.id == req.params.id
  );

  if (!student) {
    return res.status(404).json({
      message: "Student Not Found"
    });
  }

  res.json(student);

});

// POST Student
app.post("/students", (req, res) => {

  const { name, email, course } = req.body;

  if (!name || !email || !course) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  const student = {
    id: students.length + 1,
    name,
    email,
    course
  };

  students.push(student);

  res.status(201).json({
    message: "Student Added Successfully",
    student
  });

});

// UPDATE Student
app.put("/students/:id", (req, res) => {

  const student = students.find(
    s => s.id == req.params.id
  );

  if (!student) {
    return res.status(404).json({
      message: "Student Not Found"
    });
  }

  student.name = req.body.name || student.name;
  student.email = req.body.email || student.email;
  student.course = req.body.course || student.course;

  res.json({
    message: "Student Updated Successfully",
    student
  });

});

// DELETE Student
app.delete("/students/:id", (req, res) => {

  const id = parseInt(req.params.id);

  students = students.filter(
    student => student.id !== id
  );

  res.json({
    message: "Student Deleted Successfully"
  });

});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});
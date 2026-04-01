const db = require('./utils/db');
const studentRouter = require('./routes/studentsRoutes');
const Student = require('./models/studentSchema');
const Course = require('./models/courseSchema');
const Department = require('./models/departmentSchema');
const StudentDepartment = require('./models/studentDepartmentJnction');
const express = require('express');
const app = express();

// require('./models');
app.use(express.json());
Student.hasMany(Course);
Course.belongsTo(Student);

//many to many
Student.belongsToMany(Department,{through:'StudentDepartment'});
Department.belongsToMany(Student,{through:'StudentDepartment'});

app.use('/students',studentRouter);

db.sync({ force: true }).then(err=>{
    app.listen(3000,()=>{
        console.log('server started!');
    })
});



const Student = require('../models/studentSchema');
const Course = require('../models/courseSchema');

Student.hasMany(Course);
Course.belongsTo(Student);

module.exports = {
    Student,
    Course
}
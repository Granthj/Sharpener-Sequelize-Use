const Student = require('../models/studentSchema');
const Course = require('../models/courseSchema');
const Department = require('../models/departmentSchema');
const addEntries = async(req,res)=>{

    try{
        const {name,email,age} = req.body;
        const result = await Student.create({name:name,email:email,age:age});

        console.log(result);
        res.status(200).json(result);
    }
    catch(err){
        console.log('Might some error',err);
    }
}
const getEntries = async(req,res)=>{

    try{
        const result = await Student.findAll();

        console.log(result);
        res.status(200).json(result);
    }
    catch(err){
        console.log('Might some error',err);
    }
}
const deleteEntries = async(req,res)=>{

    try{
        const {id} = req.params;

        const student = Student.destroy({
            where : {
                id : id
            }
        });
        if(!student){
            res.status(404).send('User not found!');
        }
        res.status(200).send(`User Deleted with id : ${id}`);
    }
    catch(err){
        console.log(err);
        res.status(500).send('Something went wrong');
    }
}
const updateEntries = async(req,res)=>{

    try{
        const {id} = req.params;
        const {name,email,age} = req.body;

        const student = await Student.findByPk(id);

        if(!student){
            return res.status(404).send('Id not found!');
        }
        if(name){
            student.name = name;
        }
        if(email){
            student.email = email;
        }
        if(age){
            student.age = age;
        }
        await student.save();

        res.status(200).json(student);
    }
    catch(err){
        console.log(err);
        res.status(500).send('Something went wrong');
    }
}

const studentHasManyCourseEnrolled = async (req,res)=>{

    try{
        const student = await Student.create(req.body.students);
        console.log(student.id);
        const course = await Course.create({
            ...req.body.course,
            StudentDetailId:student.id
        })
        res.status(201).json(course);
    }
    catch(err){
        console.log(err);
        res.status(500).send(err);
    }
}
const addDepartment = async(req,res)=>{
    try{
        const {departmentName} = req.body;

        const department = await Department.create({departmentname:departmentName});

        res.status(201).json(department);
    }
    catch(err){
        console.error(err);
        res.status(500).send('Error at department');
    }
}
const studentManyToManyDepartment = async(req,res) =>{

    try{
        const {studentId,departmentId} = req.body;

        const student = await Student.findByPk(studentId,{include:Department});
        const department = await Department.findAll({
            where:{
                id:departmentId
            }
        });
        await student.addDepartment(department);
        res.status(200).json({
            message: 'linked department with student'
        });
        
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Error in many-to-many relation');
    }
}

module.exports = {
    addEntries,
    getEntries,
    deleteEntries,
    updateEntries,
    studentHasManyCourseEnrolled,
    studentManyToManyDepartment,
    addDepartment
}
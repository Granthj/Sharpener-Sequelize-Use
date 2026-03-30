const {Student} = require('../models/studentSchema');
const addEntries = async(req,res)=>{

    try{
        const {name,email,age} = req.body;
        const result = await Student.create({name:name,email:email,age:age});

        console.log(result);
        res.status(200).json(result);
    }
    catch(err){
        console.error('Might some error',err);
    }
}
const getEntries = async(req,res)=>{

    try{
        const result = await Student.findAll();

        console.log(result);
        res.status(200).json(result);
    }
    catch(err){
        console.error('Might some error',err);
    }
}

module.exports = {
    addEntries,
    getEntries
}
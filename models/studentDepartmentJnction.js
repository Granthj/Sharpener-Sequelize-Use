const { DataTypes } = require('sequelize');
const db = require('../utils/db');

const studentDepartment = db.define('Department',{

    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    departmentId:{
        allowNull:false,
        type:DataTypes.STRING
    },
    studentId:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
});
module.exports = studentDepartment;
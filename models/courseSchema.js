const {DataTypes} = require('sequelize');
const db = require('../utils/db');

const Course = db.define('COurses',{

    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    coursename:{
        allowNull:false,
        type:DataTypes.STRING
    },
    studentId:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
});
module.exports = Course;
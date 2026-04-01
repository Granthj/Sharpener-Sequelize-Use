const {DataTypes} = require('sequelize');
const db = require('../utils/db');

const Course = db.define('Courses',{

    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    coursename:{
        allowNull:false,
        type:DataTypes.STRING
    }
});
module.exports = Course;
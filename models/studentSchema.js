const {DataTypes} = require('sequelize');
const db = require('../utils/db');

const Student = db.define(
    'Student_Details',
    {   
        id:{
            type:DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name:{
            type: DataTypes.STRING,
            allowNull: false
        },
        email:{
            type: DataTypes.STRING,
            allowNull:false
        },
        age:{
            type:DataTypes.INTEGER,
            allowNull:false
        }
    }
);

module.exports = Student;
const {DataTypes} = require('sequelize');
const db = require('../utils/db');

const Department = db.define('Department',{

    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    departmentname:{
        allowNull:false,
        type:DataTypes.STRING
    }
});
module.exports = Department;
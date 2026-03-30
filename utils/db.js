const { Sequelize } = require('sequelize');
const sequelize = new Sequelize('studentsdb', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql'
});

(async()=>{
    try{
        await sequelize.authenticate();
        console.log('Connection estabilished');
    }
    catch(err){
        console.error('unable to connect',err);
    }
})();

module.exports = sequelize;

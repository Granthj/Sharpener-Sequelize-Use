const {sequelize} = require('./utils/db');
const studentRouter = require('./routes/studentsRoutes');
const express = require('express');
const app = express();

app.use(express.json());


app.use('/',studentRouter);

sequelize.then(result=>{
    app.listen(3000,()=>{
        console.log('server started!');
    })
});



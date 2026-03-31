const db = require('./utils/db');
const studentRouter = require('./routes/studentsRoutes');
const express = require('express');
const app = express();

app.use(express.json());


app.use('/students',studentRouter);

db.sync().then(err=>{
    app.listen(3000,()=>{
        console.log('server started!');
    })
});



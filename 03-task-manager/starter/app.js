const express = require ('express');
const app = express ();
const tasks = require('./routes/task');
require('dotenv').config();
const connectDB =  require('./db/connect');

// middleware
app.use(express.json());

// routes

app.get('/hello' , (req, res)=>{
    res.send('Task manager app')
})

app.use('/api/v1/tasks' , tasks);


// app.get('/api/v1/tasks)  -get all the tasks 


const port = 3000;

const start = async() => {
    try {
        await connectDB(process.env.MONGO_URI);
        app.listen(port , console.log(`server is listening on portal ${port}`) )
    }
    catch (error) {
        console.log(error);
    }
}


start();
const express=require('express');
const config=require('./src/configs/config');
const db=require('./src/configs/db');
const app=express();

app.use(express.json());//wave frame work for nodejs jasle request and response handle garcha
const port=config.PORT;

db.connect();

// Routes
const userRouter = require('./src/routes/userRoute');
app.use('/api/users', userRouter);

app.listen(port,()=>{//call back function 
    console.log(`server is runnin on port: ${port}`);
})
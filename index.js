const express= require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const AuthRouter=require('./Routes/AuthRoutes');
const cookieParser=require('cookie-parser');
 const {ConnectDB,ConnectMSSQL}= require('./Config/Db');

dotenv.config();
console.log("DB_SERVER:", process.env.DB_SERVER);
console.log("DB_USER:", process.env.DB_USER);
const app= express();

// middeleware
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));


ConnectDB();
//  ConnectMSSQL();
app.use('/auth',AuthRouter);


const port =process.env.PORT || 5000;
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})
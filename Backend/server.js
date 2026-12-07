const express= require("express");
const cors=require ("cors");

const db=require("./config/db");

require("dotenv").config();

const app=express();

app.use(cors());
app.use(express.json());

const foodRoutes = require('./routes/foodRoutes');

db.getConnection((err,connection)=>{
    if(err){
        console.log("Dtabase Connection Failed");
        console.log(err.message);
    }else{
        console.log("Mysql Connection Successfull ");
        connection.release();
    }
})
app.get("/",(req,res)=>{
    res.send("Welcome to foodie spot Backend ");
});
app.use("/api/foods", foodRoutes);
app.listen(5000,()=>{
    console.log("Server is Runninng on port 5000");
});
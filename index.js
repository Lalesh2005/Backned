const express = require('express')
const app =express();
require('dotenv').config();
const Port=4000;

app.get('/',(req,res)=>{
    res.send("Hello");
})

app.listen(process.env.PORT,()=>{
    console.log("Successful");
})
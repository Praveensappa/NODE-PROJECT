const express =require('express');
require('dotenv').config(".mod");
const app=express();
// const port=3000;

app.get('/',(req,res)=>{
    res.send({message:"welcome to new  node js"});
});

// importing port from env file
const port=process.env.PORT || 8000;
app.listen(port,(req,res)=>{console.log(`server is running on port${port}`)});
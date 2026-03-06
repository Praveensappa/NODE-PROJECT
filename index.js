const express =require('express');
// importing body parser -> npm i body-parser


const bodyparser=require('body-parser');
require('dotenv').config();
const app=express();
app.use(express.static('public'));
app.use(bodyparser.json());
// const port=3000;

app.get('/',(req,res)=>{
    res.send({message:"welcome to new  node js"});
});

app.get('/info',(req,res)=>{
    const qp=req.query;
    const name=qp.name ||"not provided";
    const role=qp.role || "not provided";
    res.json({message:"data fetchd from url and sent back as response", name, role});
})

app.post('/login',(req,res)=>{
    const data=req.body;
    const name=data.name || "user name not provided correctly";
    const pass=data.password || "un-authorized access";
    console.log(name,pass);
    if(name=="admin" && pass=="Praveen@123"){
        res.send({message:"login successful"});
    }else{
        res.status(404).send({message:"login failed",name,pass});
      //  res.send({message:"login failed"});
    }
})

// app.post('/post',(req,res))

app.post('/post',(req,res)=>{
    const data=req.body;
    const name=data.name || "name not provided";
    const role=data.role ||" role not provided";
    res.send( {message:"data recived",name,role});

})
// importing port from env file
const port=process.env.PORT || 8000;
app.listen(port,(req,res)=>{console.log(`server is running on port${port}`)});
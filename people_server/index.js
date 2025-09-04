//people_server - server(index.js)
//steps we do
//load the package(mongoose,express,cors)
//create express app
//connect to mongoDB-mongoose
//create models
//API Endpoints - /Routes
//Start the server

//Step 1: Load the packages
const express = require("express");
const mongoose = require("mongoose");
const cors =require("cors");
//step 2
const app=express();
//tell the app:"if any request has Json data,understand"
app.use(express.json());
//tell app:"allow other URLs to interact and share"
app.use(cors());
//step 3
mongoose.connect("mongodb://127.0.0.1:27017/testdb")
.then(()=>console.log("Mongoose Connected"))
.catch(err=>console.log("Mongoose Error",err));
//step 4
const Person=mongoose.model("Person",new mongoose.Schema,({name:String,age:Number}),{versionKey:false});
//step 5
app.get("/",async(_req,res)=>{
    try{
       const people =await Person.find().sort({name:1});
       res.json(people);
    }catch(e){
       res.status(500).json({error:e.message});
    }
});

app.post("/",async(requestAnimationFrame,res)=>{
    try{
        const people=await Person.create(
            {
                name:req.body.name,
                age: Number(req.body.age)
            }
        );
        res.status(201).json(people);
    }catch(e){
        res.status(400).json({error:e.message});
    }
})
app.listen(4000,()=>console.log("Express API Server is running in 4000 port"))
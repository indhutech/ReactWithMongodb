const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
require("dotenv").config();

const app=express()
app.use(cors())
app.use(express.json())

const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

//schema linked
const Student=require("./models/student")

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("Mongodb connected"))
.catch((err)=>console.log("connection error",err))

app.get("/",(req,res)=>{
    res.send("Backend  Running.......")
})



//test post api
//app.post("/test",(req,res)=>{
  //  console.log(req.body);
    //res.json({
      //  message:"POST API is working :",data:req.body
    //})
//})

app.get("/students",async(req,res)=>{
try{
    const students=await Student.find();
    res.status(200).json(students);
}
catch(error)
{
    res.status(500).json({
        message:error.message
    })
}
})

//delete student

app.delete("/students/:id",async(req,res)=>{
   try{
       const student=await Student.findByIdAndDelete(req.params.id);
        if(student)
        {
          return res.status(404).json({messge:"Student not found..."})
        }
        res.status(200).json({message:"Student deleted.."})
    }
    catch(error)
    {
        res.status(500).json({message:error.message})
    }
})

//update Student

app.put("/students/:id",async(req,res)=>{
    try
    {
        const student=await Student.findByIdAndUpdate(req.params.id,req.body,{
            new:true,
            runValidators:true
        })
    
        if(!student)
         {
        return res.status(404).json({message:"student not found"})
        }
    res.status(200).json({message:"student updated....",data:student})
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
})


//insert data

app.post("/students",async(req,res)=>{
    try{
        const student=new Student(req.body);
        await student.save()
        res.status(201).json({
            message:"student inserted",data:student
        })
    }
    catch(error){
        res.status(500).json({
            message:error.message
    })
    }
})



const PORT=5000;
app.listen(PORT,()=>{
    console.log("server is running.....")
})

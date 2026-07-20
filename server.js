
const express=require("express");
const app=express();
app.use(express.json());
const studentRoutes= require("./routes/studentRoutes");
app.use(studentRoutes);
const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`server running on ${PORT}`);
})
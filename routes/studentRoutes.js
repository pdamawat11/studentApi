const express=require("express");
const router = express.Router();
const {getStudents,getStudentById,addStudent, updateStudent}=require("../controllers/studentcontrollers");
router.get("/students",getStudents);
router.post("/students",addStudent);
router.get("/students/:id",getStudentById);
router.put("/students/:id",updateStudent);
module.exports=router;
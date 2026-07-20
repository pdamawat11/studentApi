
const students= require("../data/student");
const getStudents=(req,res)=>{
    res.json(students);
};
const getStudentById=(req,res)=>{
    const id=Number(req.params.id);
    const student=students.find(student=>student.id===id);
    if(!student){
        return res.status(404).json({
            message:"student not found"
        });

    }
    res.json(student);
};

const addStudent=(req,res)=>{
    const {name,age,course}=req.body;
    if(!name || !age || !course ){ return res.status(400).json({
            message:" name age course are required"
        });
    }
    const newStudent={
        id:students.length+1,
        name,
        age,
        course
    };
    students.push(newStudent);
    res.status(201).json({
        message:"student added successfully",student:newStudent
    });
};
const updateStudent=(req,res)=>{
    const id=Number(req.params.id);
    const student=students.find(student=>student.id===id);
    if(!student){return res.status(404).json({
        message:"student not found"
    });
}
const {name ,age, course}=req.body;
student.name=name || student.name;
student.age=age || student.age;
student.course=course || student.course;
res.json({
    message:"student updated",student
});
};

module.exports ={getStudents,getStudentById,addStudent,updateStudent};
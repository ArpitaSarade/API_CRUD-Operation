const express = require("express");
const app = express();
 app.use(express.json());
 const PORT = 3000;
 app.listen (PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
 });

 let tasks =[];
 let nextId=1;
 app.get("/tasks",(req, res)=>{
    res.status(200).json(tasks);
 });

 //create tasks
 app.post("/tasks",(req, res)=>{
    const{ title, description}= req.body;
    if(!title || ! description){
        return res.status(400).json({
            message: "Title and description are required"
        });
    }

    const newTask = {
        id: nextId++,
        title: title,
        description: description
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Task created successfully!",
        task: newTask
    });
 })

 //fetch tasks

 app.get("/tasks/:id",(req,res)=>{
    const id =Number(req.params.id);

    const task = tasks.find(t=>t.id===id);
    if(!task){
        return res.status(404).json({
            message:"Task not found"
        });
    }
    res.json(task);
 });

 //Edit task
 app.put("/tasks/:id",(req,res)=>{
    const id =Number(req.params.id);

    const task = tasks.find(t=>t.id===id);
    if(!task){
        return res.status(404).json({
            message:"Task not found"
        });
    }
    const{title,description}=req.body;
    task.title=title||task.title;
    task.description=description||task.description;

    res.json({
        message:"task uploaded successfully",
        task: task
    });
 });

 //delete task

 app.delete("/tasks/:id",(req,res)=>{
    const id =Number(req.params.id);

    const taskIndex = tasks.findIndex(t=>t.id===id);
    if(taskIndex ===  -1){
        return res.status(404).json({
            message:"Task not found"
        });
    }
    tasks.splice(taskIndex, 1);

    res.json({
        message: "task deleted successfully"
    });
 });
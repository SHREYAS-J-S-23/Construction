const express=require('express')
const Router=express.Router();
const Project=require('../Modles/Project')
const {Createproject,getallprojects,getprojectbyid,updatebyid,deletebyid}=require('../Controllers/Projectcontroller')
//create a new project
Router.post('/add',Createproject);
//get all projects
Router.get('/all',getallprojects);

//get project by id
Router.get('/:id',getprojectbyid);

//update project by id
Router.put('/update/:id',updatebyid);

//delete project by id
Router.delete('/delete/:id',deletebyid);


module.exports=Router;

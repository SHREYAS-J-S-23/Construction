const express=require('express')
const Router=express.Router();
const Service=require('../Modles/Services')
const {Createproject,getallprojects,getprojectbyid,updatebyid,deletebyid}=require('../Controllers/Servicecontroller')
//create a new service
Router.post('/',Createproject);
//get all services
Router.get('/',getallprojects);

//get service by id
Router.get('/:id',getprojectbyid);

//update service by id
Router.put('/:id',updatebyid);

//delete service by id
Router.delete('/:id',deletebyid);


module.exports=Router;

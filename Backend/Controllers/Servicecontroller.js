const Service=require('../Modles/Services')

//create a new service
const Createproject=async(req,res)=>{
    try{
        const {title,description,image}=req.body;
        const newProject= await Service.create(req.body);
        res.status(201).json(newProject);
    }
    catch(err)
    {
        res.status(500).json({message:'Error in creating new project'})
    }
}
//get all services
const getallprojects=async(req,res)=>{
    try{
        const projects=await Service.find();
        res.status(200).json(projects)
    }
    catch(err){
        res.status(500).json({message:'Error in fetching projects'})
    }
}
//get service by id
const getprojectbyid=async(req,res)=>{
    try{
        const {id}=req.params;
        const project=await Service.findById(id);
        res.status(200).json(project)
    }
    catch(err){
        res.status(500).json({message:'Error in fetching project'})
    }
}
//update service by id
const updatebyid=async(req,res)=>{
    try{
        const{id}=req.params
        const updatedProject=await Service.findByIdAndUpdate(id,
            req.body,{new:true})
    res.status(200).json(updatedProject)
}
catch(err)
{
    res.status(500).json({message:'Error in updating project'})
}
}
//delete service by id
const deletebyid=async(req,res)=>{
    try{
        const{id}=req.params;
        await Service.findByIdAndDelete(id);
        res.status(200).json({message:'service deleted successfully'})
    }
    catch(err)
    {
        res.status(500).json({message:"Error in deleting project"})
    }
}

module.exports={Createproject,getallprojects,getprojectbyid,updatebyid,
deletebyid
}
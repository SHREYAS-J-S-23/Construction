const Project=require('../Modles/Project')

//create a new project
const Createproject=async(req,res)=>{
    try{
        const {name,image,description,location}=req.body;
        const newProject= await Project.create(req.body);
        res.status(201).json(newProject);
    }
    catch(err)
    {
        res.status(500).json({message:'Error in creating new project'})
    }
}
//get all projetcs
const getallprojects=async(req,res)=>{
    try{
        const projects=await Project.find();
        res.status(200).json(projects)
    }
    catch(err){
        res.status(500).json({message:'Error in fetching projects'})
    }
}
//get project by id
const getprojectbyid=async(req,res)=>{
    try{
        const {id}=req.params;
        const project=await Project.findById(id);
        res.status(200).json(project)
    }
    catch(err){
        res.status(500).json({message:'Error in fetching project'})
    }
}
//update project by id
const updatebyid=async(req,res)=>{
    try{
        const{id}=req.params
        const updatedProject=await Project.findByIdAndUpdate(id,
            req.body,{new:true})
    res.status(200).json(updatedProject)
}
catch(err)
{
    res.status(500).json({message:'Error in updating project'})
}
}
//delete project by id
const deletebyid=async(req,res)=>{
    try{
        const{id}=req.params;
        await Project.findByIdAndDelete(id);
        res.status(200).json({message:'project deleted successfully'})
    }
    catch(err)
    {
        res.status(500).json({message:"Error in deleting project"})
    }
}

module.exports={Createproject,getallprojects,getprojectbyid,updatebyid,
deletebyid
}
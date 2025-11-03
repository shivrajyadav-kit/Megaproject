import { json } from "express";
import { Project } from "../models/project.model.js";
import { ProjectMember } from "../models/projectmember.models.js";

const getProjects = asyncHandler(async (req, res) => {
  try {
   
    const data = await User.find({});
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
  }


});
const getprojectById = asyncHandler(async (req, res) => {

try {
        const {id} = req.pqrams;
        if(!id){
            return res.status(400).json({message: "Id not found."});

        }
        const getUser = await User.findById(id);
        if(!getUser){
            return res.status(400).json({message:"user not found"});
        }
        return res.status(200).json(getUser);
    
} catch (error) {
    console.log("Error, getting user by id", error);
    return res.status(400).json(error);
    
}    

});
const createProject = asyncHandler(async (req, res) => {
  const { name, description, createdBy } = req.body;
  if (!name || !description || !createdBy ) {
    return res.status(404).json({
      message: "All feilds are required",
    });
}
try {
    const createUser = new Project({ name, description, createdBy });
    const newdata = await createUser.save();
    return res.status(200).json(newdata);
    
} catch (error) {
    console.log("Project not Found",error);
    return res.status(400).json(error)
    
}

  // validation
});  // wrong model used


const updateProject = asyncHandler(async (req, res) => {
  const { name, description, createdBy } = req.body;
  if(!name || !description || !createdBy){
    return res.status(400).json({message: "All feilds are required"});
  }
  try {
    const updateUser = await Project.Update({ email, username, password, role });
    if(!updateUser){
        return res.status(400).json(updateUser);
    }

    return res.status(200).json({message: "update successfully"})
    
  } catch (error) {
    console.log("Error in  Project updated",error);
    return res.status(400).json(error);
    
  }

  // validation
}); // wrong model and data

const deleteProject = asyncHandler(async (req, res) => {
try {
    const deleteProject = await Project.deletemany({});
    return res.status(200).json(deleteProject);
    
} catch (error) {
    console.log(error)
    return res.status(400).json({message:"Error in delete project"});
    
}  

  // validation
}); //query from project model

const addMemberToproject = asyncHandler(async (req, res) => {
  const {memberId } = req.params;
  if(!memberId){
  return res.status(400).json({message: "All feilds are required"});

  }
  try {
    const addMember = await ProjectMember.findById(memberId);
    if(!addMember){
      return res.status(400).json({message: "Member not found"});
    }

    const add = await ProjectMember.save();
    return res.status(200).json(add);
    
    
  } catch (error) {
    console.error(error);
    return res.status(500).json({message: "Member not added"});
    
  }

  // validation
}); //model is wrong  

const getProjectMembers = asyncHandler(async (req, res) => {
  const { email, username, password, role } = req.body;

  // validation
});

const updateProjectMember = asyncHandler(async (req, res) => {
  const { email, username, password, role } = req.body;

  // validation
});
const deleteMember = asyncHandler(async (req, res) => {
  const { email, username, password, role } = req.body;

  // validation
});

export {getprojectById,createProject,updateProject,deleteProject,addMemberToproject}

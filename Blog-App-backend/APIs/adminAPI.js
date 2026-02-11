import exp from "express";
import {UserTypeModel} from '../models/userTypeModel.js';
export const adminRoute=exp.Router(); 

//Read all articles(optional)

//Block user
adminRoute.put('/blockuser',async(req,res)=>{
// find the user is there in db or not
  let {userId}=req.body; //here we can take from params url patha also 
  console.log(userId);
 //find user and check the user available or not
  let user= await UserTypeModel.findById(userId); //
  if(!user)
  {
    return res.status(404).json({message:"user is not existed/found"});
  }
    //update the user isActive false
   let blockedUser=await UserTypeModel.findByIdAndUpdate(userId,{$set:{isActive:false}},{new:true})
//send res
res.status(200).json({
        message:"user blocked successfully",
        payload:blockedUser
    })
})


//Unblock user
adminRoute.put('/unblockuser',async(req,res)=>{
// find the user is there in db or not
  let {userId}=req.body;
  //console.log(userId);
 //find user and check the user available or not
  let user= await UserTypeModel.findById(userId); //
  if(!user)
  {
    return res.status(404).json({message:"user is not existed/found"});
  }
    //update the user isActive false
   let blockedUser=await UserTypeModel.findByIdAndUpdate(userId,{$set:{isActive:true}},{new:true})
//send res
res.status(200).json({
        message:"user unblocked successfully",
        payload:blockedUser
    })
})




import {UserTypeModel} from "../models/userTypeModel.js"

export const checkAuthor=async(req,res,next)=>{
    //get author id 
let aid=req.body?.author || req.params.authorId
     //verify author 

     let author=await UserTypeModel.findById(aid);
     //if author found
    if(!author){
        return res.status(401).json({message:"Invalid Author"})
    }

     //if author found but role is different
     if(author.role!=="AUTHOR")
     {
        return res.status(403).json({message:"user is not an author"});
     }
     //if author blocked
     if(!author.isActive)
     {
       return res.status(403).json({message:"Author acoount is not active"});
     }
    //forward req to next
    next();
    
   

}
import exp from "express"
import {authenticate, register} from "../services/authService.js"
import {ArticleModel} from '../models/articleModel.js'
export const userRoute=exp.Router();


//Register user 
userRoute.post("/users",async (req,res)=>{
    //get user obj from req 
    let userObj=req.body; 
    //call register 
    const newUserObj=await register({...userObj,role:"USER"});
    //send response
    res.status(201).json({
        message:"user created successfully",
        payload:newUserObj
})

})

//Read all articles 
userRoute.get('/articles',async(req,res)=>{
    //get the all articles in ArticleModel
    let articles=await ArticleModel.find();
    //if article not found
    if(articles.length===0)
    {
        res.status(401).json({message:"articles not found"});
    }
    //response of all the articles
    res.status(200).json({message:"all articles",payload:articles});
})

//Add comments to article
userRoute.put('/articles/:articleId',async(req,res)=>{
    // get the articleId from url path
     let {articleId}=req.params;
     //get the author id and comment from req body
     let {author,comment}=req.body;
     //checking the article in the ArticleModel
     let articleOfDB=await ArticleModel.findById(articleId);
     //if article not found
     if(!articleOfDB)
     {
           return res.status(401).json({message:"article not found"});
     }
     //if article found and then add the comments to the author id
      articleOfDB.comments.push({author,comment})
      //save to the db
     let updatedArticle=await articleOfDB.save();
     //send response
     res.status(200).json({message:"comment added succesfully",payload:updatedArticle})
})
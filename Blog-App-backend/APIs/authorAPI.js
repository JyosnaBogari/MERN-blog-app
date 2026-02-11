import exp from "express"
import {register,authenticate} from "../services/authService.js"
import { UserTypeModel } from "../models/userTypeModel.js";
import {ArticleModel} from "../models/articleModel.js"
import {checkAuthor} from "../middlewares/checkAuthor.js";
import {verifyToken} from '../middlewares/verifyToken.js';
export const authorRoute=exp.Router();

//Register author() public route
authorRoute.post("/users",async (req,res)=>{
    //get user obj from req 
    let userObj=req.body;
    //call register 
    const newUserObj=await register({...userObj,role:"AUTHOR"});
    //send response
    res.status(201).json({
        message:"author created successfully",
        payload:newUserObj
})

})

//Create article  protected route
authorRoute.post("/articles",verifyToken,checkAuthor,async (req,res)=>{
    //get article obj from req
    let articleObj=req.body;
    //check for the author 
    /*let author=await UserTypeModel.findById(articleObj.author);
    if(!author){
        return res.status(400).json({
            message:"Author not found"
        })
    }*/
    //create article document
    let newArticleDoc=new ArticleModel(articleObj);
    //save article document
    let createdArticle=await newArticleDoc.save();
    //send response
    res.status(201).json({
        message:"article created successfully",
        payload:createdArticle
    })
})
//Read articles of author protected
authorRoute.get("/articles/:authorId",verifyToken,checkAuthor,async (req,res)=>{
    //get author id from query params
    let authorId=req.params.authorId;
    //check for the author
    /*let author=await UserTypeModel.findById(authorId);
    if(!author){
        return res.status(400).json({
            message:"Author not found"
        })
    }*/
 
    //read articles by this author which are active
    let articles=await ArticleModel.find({author:authorId,isArticleActive:true}).populate("author","firstName email");
    //send response
    res.status(200).json({
        message:"articles read successfully",
        payload:articles
    })

})

//Edit article protected route

authorRoute.put('/articles',async(req,res)=>{
//get modified article from req
  let {articleId,title,category,content,author}=req.body;
 //find article and check the article is published by the author received from client
  let isArticleAvailable= await ArticleModel.findOne({_id:articleId,author:author});
  if(!isArticleAvailable)
  {
    res.status(401).json({message:"article is not existed/found"});
  }
    //update the article
   let updatedArticle=await ArticleModel.findByIdAndUpdate(articleId,{$set:{title,category,content}},{new:true})
//send res
res.status(200).json({
        message:"articles updated successfully",
        payload:updatedArticle
    })
})


//Delete article (protected)

authorRoute.delete('/articles',async(req,res)=>{
//get modified article from req
  let {articleId,author}=req.body;
 //find article and check the article is published by the author received from client
  let isArticleAvailable= await ArticleModel.findOne({_id:articleId,author:author});
  if(!isArticleAvailable)
  {
    return res.status(404).json({message:"article is not existed/found"});
  }
    //update the article
   let deletedArticle=await ArticleModel.findByIdAndUpdate(articleId,{$set:{isArticleActive:false}},{new:true})
//send res
res.status(200).json({
        message:"articles deleted successfully",
        payload:deletedArticle
    })
})


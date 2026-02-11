import exp from "express";
import { connect } from "mongoose";
import {userRoute} from "./APIs/userAPI.js";
import {adminRoute} from "./APIs/adminAPI.js";
import {authorRoute} from "./APIs/authorAPI.js";
import {commonRoute} from './APIs/commonAPI.js';
import {config} from "dotenv";
import cookieParser from "cookie-parser";
config();//dotenv files load

//create express application
const app=exp();

//add body parser middleware 
app.use(exp.json());

//add cookie parser
app.use(cookieParser());

//middlewares for Routes[APIs] 
app.use('/user-api',userRoute);
app.use('/author-api',authorRoute);
app.use('/admin-api',adminRoute);
app.use('/common-api',commonRoute);

//connect to db 
const connnectDB=async()=>{
    try{
    await connect(process.env.DB_URL)
    console.log("DB connection successful");
    //start http server 
    app.listen(process.env.PORT,()=>{
        console.log(`Server is running on port ${process.env.PORT}`);
    })
    }catch(err){
        console.log("DB connection failed", err);
    }

}

//calling the DB function
connnectDB();

//dealing with invalid path
//after checking all the pathsi.e APIs then if not match come to here
app.use((req,res,next)=>{
    console.log(req.url);
    res.json({message:`${req.url} is Invalid path`})
});

//error handling middleware
app.use((err,req,res,next)=>{
    console.log("err :",err);
    res.status(500).json({message:"error",reason:err.message})
})

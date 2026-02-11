import {config} from 'dotenv';
import jwt from 'jsonwebtoken';
config(); //load the env files

export const verifyToken=async(req,res,next)=>{

    //read token from  req
    let token=req.cookies.token;
    //console.log("token:",token);
    if(token===undefined)
    {
        return res.status(400).json({message:"unauthorized request please login"});
    }
    //verify the validity of the token
    let decodedToken=jwt.verify(token,process.env.SECRET_KEY)
    next(); //continue the next statements
}
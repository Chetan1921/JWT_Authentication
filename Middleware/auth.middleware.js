const jwt=require('jsonwebtoken');
const User = require('../Models/UserModel');
const authMiddleware = async (req,res,next)=>{
    try{
     const token=req.cookies.token;
     if(!token)
     {
        return res.status(401).json({
            message:'Unauthorised'
        })
     }
     const decoded=jwt.verify(token,process.env.JWT_SECRET);
       req.user=  await User.findById(decoded.id);
       next();
    }
    catch(ex)
    {
        console.error(ex.message);
        console.log("hellow");
        res.status(500).json({message:"Internal Server Error"});
    }
}
module.exports={
    authMiddleware
}
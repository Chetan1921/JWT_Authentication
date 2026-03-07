const User = require("../Models/UserModel");
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

const SignUP= async(req,res)=>{
   try{
    const {name,email,password}=req.body;
    if(!name||!email|!password)
    {
        return res.status(400).json({message:"Please fill all the fields"});
    }
    let user=await User.findOne({email});
    if(user)
    {
        return res.status(400).json({message:"User already exists"});
    }
    const salt=await bcrypt.genSalt(10);
    const hashedPassword=await bcrypt.hash(password,salt);
   user=await User.create({
    name:name,
    email:email,
    password:hashedPassword
   })
   const token=jwt.sign({id:user._id},process.env.JWT_SECRET,
    {expiresIn:'2d'}
);
  res.cookie('token',token,{
    httpOnly:true,
    secure:process.env.NODE_ENV==='production',

  })
  console.log(token);
  
    return res.status(201).json({
        message:"User created successfully",
        user:user,
        }
    );

   }
   catch(ex)
   {
    console.error(ex.message);
    res.status(500).json({message:"Internal Server Error"});
   }
}

const Login= async(req,res)=>{
    try{
        const {email,password}=req.body;
        if(!email||!password)
        {
            return res.status(400).json({
                message:"Please fill all the fields"
            })
        }
      let user= await User.findOne({email});
      if(!user)
      {
        return res.status(400).json({message:"No Email Registered"});
      }
      let isMatch= await bcrypt.compare(password,user.password);
      if(!isMatch)
      {
        return res.status(400).json({message:"Invalid Password"});
      }
      const token=jwt.sign({id:user._id},process.env.JWT_SECRET,
        {expiresIn:'2d'}
    );
    res.cookie('token',token,{
        httpOnly:true,
        secure:process.env.NODE_ENV==='production',
    }
)
    console.log(token);
    return res.status(200).json({
        message:'Logged In Successfully',
        user:user,
    })
    }
    catch(ex)
    {
        console.error(ex.message);
        res.status(500).json({message:"Internal Server Error"});
    }
   

}

const Logout= async function (req,res)
{
    try{
        // res.clearCookie('token');
        res.cookie('token','',{
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            expires:new Date(0)
        })
        return res.status(200).json({
            message:"Logged Out Successfully",
           
        });
    }
    catch(ex)
    {
        console.error(ex.message);
        res.status(500).json({message:"Internal Server Error"});
    }
}





const Profile= async(req,res)=>{
    try{
        return res.status(200).json({
            message:'Authorised',
            user:req.user
        })
     
    }
    catch(ex)
    {
        console.log(ex.message);
    }
}

module.exports={
    SignUP,
    Login,
    Logout,
    Profile
}
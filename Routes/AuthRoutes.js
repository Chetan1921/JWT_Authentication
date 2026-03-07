const express=require('express');
const router=express.Router();
const {authMiddleware}=require('../Middleware/auth.middleware');
const {SignUP,Login,Logout,Profile}=require('../Controller/AuthController');

router.post('/Signup',SignUP);
router.post('/Login',Login);
router.post('/Logout',Logout);
router.get('/profile',authMiddleware,Profile);
module.exports=router;
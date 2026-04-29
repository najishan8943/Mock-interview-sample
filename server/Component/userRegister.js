const User = require('../Model/userModel')
const argon = require('argon2')
const jwt = require('jsonwebtoken')
require("dotenv").config()

async function register(req,res) {
    try {
        const { email, password} = req.body
        if( !email || !password){
            return res.status(401).json({status:false,message:"All fields must be filled"})
        } 

        const existUser = await User.findOne({email})
        if(existUser){
            return res.status(400).json({status:false,message:"User already exist"})
        }

        const hashedpassword = await argon.hash(password)
        const newUser = new User ({
            email,
            password:hashedpassword
        })
        await newUser.save()
        return res.status(200).json({ status:true, message:"User Registration success"})
    } catch (error) {
       return res.status(500).json({status:false, message:error.message}) 
    }
}

async function login(req,res){
    try {
        const {email, password} = req.body
          if( !email || !password){
            return res.status(401).json({status:false,message:"All fields must be filled"})
        } 

     const details = await User.findOne({email})
     if(!details){
        return res.status(401).json({status:false,message:"User not found"})
     }
     const isMatch = await argon.verify(details.password,password )
     if(!isMatch)return res.status(401).json({status:false,message:"invalid user"})
         const payload = {
        user:{
            id:details.id
        }}
        const token = jwt.sign(payload, process.env.SecKey,{expiresIn:"1h"})
        return res.status(200).json({status:true, message:"Successfull login",token})
    } catch (error) {
       return res.status(500).json({status:false,message:error.message}) 
    }
}

async function  profile (req, res) {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({  status: false,  message: "User not found" });
        }

        return res.status(200).json({ status: true, user});
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message});
    }
};

module.exports ={register, login, profile}
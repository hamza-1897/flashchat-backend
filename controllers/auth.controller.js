import { generateToken } from '../lib/utils.js'
import User from '../models/user.model.js'
import bycrypt from 'bcryptjs'
import cloudinary from "../lib/cloudinary.js"

export const signup = async (req,res)=>{
    const {email, fullName , password} = req.body
try {

    if(!fullName || !email || !password){
      return res.status(400).json({message: "All fields are required!!"})

    }


    if(password.length < 8 ){
        return res.status(400).json({message: "password must be of 8 character"})
    }

    const user = await User.findOne({email})
    if (user) return res.status(400).json({Message : "Email already exist..."});

    const salt = await bycrypt.genSalt(10)
    const hashPassword = await bycrypt.hash(password,salt)

    const newUser = new User({
        fullName,
        email,
        password: hashPassword
    })
    if(newUser){
//Generate jwt token
        generateToken(newUser._id,res);
        await newUser.save();
        res.status(201).json({
            _id: newUser._id,
            fullName: newUser.fullName,
            email:newUser.email,
            profilePic:newUser.profilePic
        })

    }else{
        res.status(400).json({message:"Ivalid user data"})
    }


} catch (error) {
    console.log("Error on signup",error.message)
    res.send(500).json({message:"Internla Server Error"})
}
}

export const login = async (req,res)=>{
const {email , password} = req.body;
try {
    const user = await User.findOne({email})
    if(!user){
        return res.status(400).json({message:"Invalid Credentials"})
    }

    const passCorrect = await bycrypt.compare(password, user.password);
    if(!passCorrect){
        return res.status(400).json({message:"Invalid Credentials"})
    }

    generateToken(user._id,res);

        res.status(200).json({
            id:user._id,
            fullName: user.fullName,
            email: user.email,
            profilePic: user.profilePic
        })
    
 

} catch (error) {

    console.log("Error in controller", error.message);
        return res.status(500).json({message:"Enternal Server Error"});
    
}
}

export const logout = (req,res)=>{
try {
    res.cookie("jwt","",{maxAge:0})
            return res.status(200).json({message:"Logout successfully"});

} catch (err) {
    console.log("Error in logout controller",err.message)
            return res.status(500).json({message:"Enternal Server Error"});

}
}

export const updateProfile = async (req, res) =>{
   const {profilePic} = req.body
    try {
      const userId = req.user._id;

        if (!profilePic){
            res.status(400).json({message:"Profile Pic required"})
        }

        const uploadResponse = await cloudinary.uploader.upload(profilePic)
        const userUpdate = await User.findByIdAndUpdate(userId,{profilePic:uploadResponse.secure_url},{new:ture}) 
        res.status(200).json(userUpdate);


    } catch (error) {
         console.log("Error in profilePicUpdate controller",err.message)
            return res.status(500).json({message:"Enternal Server Error"});
    }
}

export const chekAuth = (req,res)=>{
    try {
        res.status(200).json(req.user)
    } catch (error) {
         console.log("Error in chekAuth controller",err.message)
            return res.status(500).json({message:"Enternal Server Error"});
    }
}
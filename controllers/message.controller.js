import User from "../models/user.model.js";
import Message from "../models/message.modle.js";
import cloudinary from "../lib/cloudinary.js";

export const getUserForSidebar = async (req,res)=>{
try {
    const loggedinUser = req.user._id;
    const filtterdUser = await User.find({_id:{$ne:loggedinUser}}).select("-password");
    res.status(200).json(filtterdUser)
} catch (error) {
    console.log("Error in getUserForSidebar controller",error.message);
    res.status(500).json("Internnal server error")
}
}


export const getMessages = async (req,res)=>{
   
    try {
    const {id:userToChatId} = req.params
    const myId = req.user._id
    
    const messages = await Message.find({
        $or:[
            {senderId: myId, receiverId: userToChatId},
            { senderId:userToChatId , receiverId:myId}
        ]
    })

    res.status(200).json(messages)
    } catch (error) {
        console.log("Error in getMessages controller",error.message);
    res.status(500).json("Internnal server error")
    }
}

export const sendMessage = async (req,res)=>{
    try {
        const {text, image} = req.body;
        const {id:receiverId} = req.params;
        const senderId = req.user._id;

        let imageUrl;
        if(image){
            const uploadRes = await cloudinary.uploader.upload(image);
            imageUrl = uploadRes.secure_url;
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            text,
            image : imageUrl
        })

        await newMessage.save();
        
        //socket.io

        res.status(201).json(newMessage)
    } catch (error) {
        console.log("Error in sendMessage controller",error.message);
    res.status(500).json("Internnal server error")
    }
}
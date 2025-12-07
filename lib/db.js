import mongoose from 'mongoose'

export const connectDB = async () =>{
  try{
const conn = await mongoose.connect(process.env.DBURL);
console.log('Mongodb connected>>>')
    }
    catch(err){
        console.log("Mongodb connection failed:" , err)
    }
};
  

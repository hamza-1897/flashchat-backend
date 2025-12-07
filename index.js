import express from 'express';
import { connectDB } from './lib/db.js';
import dotenv from 'dotenv'
import cookieParse from "cookie-parser"
dotenv.config()
const port = process.env.PORT
const app = express();
import authRoute from './routes/auth.route.js'
import messageRoute from './routes/message.route.js'

app.use(express.json())
app.use(cookieParse());

app.use("/api/auth", authRoute)
app.use("/api/message", messageRoute)


app.listen(port, ()=>{
    console.log("Server is running on port 3000....");
    connectDB();
})

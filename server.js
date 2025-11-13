import e from "express";
import { config } from "dotenv";
import mongoose from "mongoose";
import userRouter from "./routes/userRoutes.js";
import bookRoutes from './routes/bookRoutes.js';
import authorRoutes from './routes/authorRoutes.js';
import cookieParser from "cookie-parser";
import cors from 'cors'

config();
const app = e();
const port = process.env.PORT || 6900;

app.use(e.json())
app.use(e.urlencoded({extended:true}))
app.use(cookieParser())


app.use(cors({
    origin:"http://localhost:5173"
}))

mongoose.connect(process.env.MONGODB_URI)
.then(()=>console.log("Mongodb connected successfully"))
.catch((error)=> console.log("Error connecting to mongodb :", error))

app.use('/users', userRouter)
app.use('/books', bookRoutes)
app.use('/authors', authorRoutes)


app.listen(port, ()=>{
    console.log(`server is running on port : ${port}`)
})
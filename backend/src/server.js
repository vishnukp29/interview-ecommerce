import express from 'express'
import dotenv from 'dotenv'
import { dbConnect } from './config/db.js'
import { userRouter } from './routes/userRoutes.js'

dotenv.config()
const app = express()
dbConnect();

app.use(express.json())
app.use("/api/user",userRouter)

const PORT = process.env.PORT || 5001;

app.listen(PORT, ()=>{
    console.log("Server Started at PORT:",PORT);
})

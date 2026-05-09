import express from 'express'
import router from './routes/notes.router.js'
import userRouter from './routes/user.routes.js'
import { connectDB } from './config/db.js'
import cors from 'cors'
import dotenv from 'dotenv'

const app = express()

dotenv.config()
connectDB()

app.use(cors())
app.use(express.json())

//routes
app.use("/api/notes/", router)
app.use("/api/user",userRouter)

app.listen(process.env.PORT, ()=>{
  console.log("Connected to server")
})
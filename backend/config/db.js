import mongoose from "mongoose";
import dotenc from 'dotenv'

export const connectDB = async ()=>{
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected to db")
  } catch (error) {
    console.error('Error to connect db',error)
  }
}
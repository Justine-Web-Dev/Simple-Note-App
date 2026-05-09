import express from "express"

import {getUser, createUser,login} from "../controllers/user.controller.js"
import authMiddleware from "../middleware/authMiddleware.js"

const userRouter = express.Router()

userRouter.get("/",getUser)
userRouter.post("/register",createUser)
userRouter.post("/login",login)

export default userRouter
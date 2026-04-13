import express from 'express'
import { userSignup } from '../controllers/userController.js'

export const userRouter = express.Router();

userRouter.post("/signup",userSignup)
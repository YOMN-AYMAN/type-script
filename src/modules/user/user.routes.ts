import { Router } from "express"
import { signup } from "./user.controller"

export const userRouter = Router()

userRouter.post("/signup", signup)
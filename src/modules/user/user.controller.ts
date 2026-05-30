
import { Request, Response } from "express"
import { User } from "../../connection/models/user.model"

export const signup = async (req: Request, res: Response) => {
    try {
        const { username, email, password, age } = req.body

        const user = new User({
            username,
            email,
            password,
            age
        })

        const savedUser = await user.save()

        res.status(201).json({
            message: "User created successfully",
            data: savedUser
        })

    } catch (error) {
        res.status(500).json({
            message: "Error creating user",
            error
        })
    }
}
import express from 'express'
import { db } from './connection/dbConnection'
import dotenv from 'dotenv'
import { userRouter } from './modules/user/user.routes'
dotenv.config()

const app = express()
const port = process.env.PORT || 3000
app.use(express.json())

db()

app.use("/users",userRouter)


app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))
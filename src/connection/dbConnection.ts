import { connect } from "mongoose";


export function db(){
    console.log("MONGO_URI =", process.env.MONGO_URI)
    connect(process.env.MONGO_URI as string).then(()=>{
        console.log("mongoDB connected successfully")
    }).catch((error)=>{
        console.log("connecting failed there is an error " , error)
    })
}
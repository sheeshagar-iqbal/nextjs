import mongoose from "mongoose";

export async function connectdb() {
    await mongoose.connect('mongodb://127.0.0.1:27017/razorpay2')
    .then(()=>console.log("db connected")
    )
    .catch((err)=>console.log("db not connected")    )
}
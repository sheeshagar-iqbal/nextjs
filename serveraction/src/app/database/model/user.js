import mongoose from "mongoose";

const userschema = new mongoose.Schema({
    name:String,
    age:String,
    contact:String
})

const usermodel =mongoose.model('user',userschema)

export default usermodel
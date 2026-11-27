import mongoose from "mongoose";


const userschema = new mongoose.Schema({
    name:String,
    contact:String,
    email:String,
    password:String
}

)

const usermodel = mongoose.model('userinfo',userschema)

export default usermodel
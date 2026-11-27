import dbconnect from "@/app/lib/db"
import usermodel from "@/app/lib/model/user"
import bcrypt from 'bcrypt'
import { NextResponse } from "next/server"
import jwt from 'jsonwebtoken'
export async function POST(request) {
    await dbconnect()
    const data = await request.json()
    console.log(data);
    
    const {email,password}=data
    let user = await usermodel.findOne({email:email})
    console.log(user);
    if(!user){
    return NextResponse.json({'message':'user not found'})
    }
    
    let passtrue = await bcrypt.compare(password,user.password)
    console.log(passtrue);
    if(!passtrue){
    return NextResponse.json({'message':'password not match'})
    }

    const token = jwt.sign({
        id:user._id,email:user.email},"MYSECRET1232",{expiresIn:"1d"})


    return NextResponse.json({'message':'userlogin',user,token})

}
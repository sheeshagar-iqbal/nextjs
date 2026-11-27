import dbconnect from "@/app/lib/db"
import usermodel from "@/app/lib/model/user"
import bcrypt from 'bcrypt'
import { NextResponse } from "next/server"

export async function POST(request) {
    await dbconnect()
    const data = await request.json()
    console.log(data);
    
    const {name,contact,email,password}=data
    
    // let hashpass = await bcrypt.hash(password,10)
    let hashpass = await bcrypt.hash(String(password),10)

    let res = await usermodel.create({name,contact,email,password:hashpass})

    return NextResponse.json({'message':'userlogin',res})

}
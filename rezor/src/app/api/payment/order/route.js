import razorpay from "@/app/lib/razorpay";
import { NextResponse } from "next/server";


export async function POST(request) {
    try{
        let {amount}= await request.json()
        const order =razorpay.orders.create({
            amount: amount*100,
            currency:"INR",
            receipt: "order_"+ Date.now()        })


            return NextResponse.json({success:true,order})
    }catch(error
    ){
            return NextResponse({
                success:false,
                message:error
            })
    }
}
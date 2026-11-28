import React from 'react'
import User from '@/models/User'
import Payment from '@/models/Payment'
import connectDB from '@/lib/mongoConnect'
import { NextResponse } from 'next/server'
export async function GET(){
 try {
    await connectDB()
     const users=await User.find({}).lean()
            let creators=[]
             if(users){  
         creators=await Promise.all(users.map(async (user)=>({
           _id:user._id.toString(),
           paymentCount:await Payment.countDocuments({creatorId:user._id}),
           Username:user.Username,
           About:user.About,
           Name:user.Name,
           Email:user.Email,
           Provider:user.provider
       })))
       }
        if (!users) {
            return NextResponse.json(
                { message: "Users not found" },
                { status: 404 }
            );
        }
        return NextResponse.json({creators}, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { message: error.message },
            { status: 500 }
        );
    }
}
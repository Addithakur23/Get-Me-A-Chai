import Username from "@/app/[username]/page";
import mongoose, { Schema } from "mongoose";
import Email from "next-auth/providers/email";
const UserSchema=new mongoose.Schema({
    Name:String,
    Email:String,
    Username:String,
    About:String,
    Profile_picture:String,
    Cover_picture:String,
    Provider:{
        type:String,
        required:true
    },
    ProviderAccountID:{
        type:String,
        required:true
    },
    Razorpay:{
        ID:String,
        secret:String,
        iv:String
    }
})

UserSchema.index({Username:1,Email:1,Provider:1})

export default mongoose.models.User ||mongoose.model("User",UserSchema)
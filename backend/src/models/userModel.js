import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    userName:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        required:true,
        enum:["user", "admin"]
    },
    address:{
        type:String,
        required:true,
    },
    
    
}, { timestamps: { createdAt: 'created_at' } })
 const User = mongoose.model("User",userSchema)
 export default User;
import mongoose from "mongoose";


const webtoken = new mongoose.Schema({
    userId :{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    refreshToken :{
        type:String,
        required:true,
    
    },
    expireAt:{
        type:Date,
        required:true,
    }
})


const WebToken = mongoose.model("WebToken",webtoken)
export default WebToken
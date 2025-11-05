const mongoose=require('mongoose');

const userSchema=new mongoose.Schema({
    username:{
        type: String,
        required:true,
        unique: true,
        trim: true,
    },
    email:{
        type:String,
        required: true,
        unique: true,

    },
    contact:{
        type:String,
        required: true,

    },
    address:{
        type:String,
        required:true,
    },
    createdAt: {
        type: Date,
        default:Date.now
    },
});

const User= mongoose.model("User", userSchema);

module.exports =User;
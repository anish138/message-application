import mongoose from "mongoose";


const chatSchema = new mongoose.Schema({
    participants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserModel"
    }],
    isgroup: {
        type: Boolean,
        default: false
    },
    groupname: {
        type: String,
        default: null
    },
    groupadmin: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserModel",
        default: null
    },
    lastmessage: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Msgmodel",
        default: null
    },
},
    {
        timestamps: true

    });

const chatmodel = mongoose.model("chatmodel", chatSchema, "ChatDB")

export default chatmodel
import mongoose from "mongoose";


const msgSchema = new mongoose.Schema({

    conversationid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "chatmodel",
        required: true
    },
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserModel",
        required: true
    },
    content: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ["text", "image", "video", "file"],
        default: "text"
    },
    status: {
        type: String,
        enum: ["sent", "delivered", "read"],
        default: "sent"
    }
},
    {
        timestamps: true
    })


const Msgmodel = mongoose.model("Msgmodel", msgSchema, "MessageDB")

export default Msgmodel;
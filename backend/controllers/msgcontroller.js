import Msgmodel from "../models/msgmodel.js";
import chatmodel from "../models/chatmodel.js";
import { io, onlineUsers } from "../socket/socket.js";



const sendMessage = async (req, res) => {

    try {

        const senderId = req.user.id;

        const { conversationid, content, type } = req.body;

        if (!conversationid || !content) {
            return res.status(400).json({
                message: "conversation id and content are required"
            });
        }

        const chat = await chatmodel.findById(conversationid);


        if (!chat) {
            return res.status(404).json({
                message: "chat not found"
            });
        }

        const message = await Msgmodel.create({
            conversationid,
            sender: senderId,
            content,
            type: type || "text"
        });

        await chatmodel.findByIdAndUpdate(conversationid, { lastmessage: message._id });

        const receiverId = chat.participants.find((id) => id.toString() !== senderId.toString());

        const receiverSocketId = onlineUsers.get(receiverId.toString());

        if (receiverSocketId) {

            io.to(receiverSocketId).emit("receive-message", message);

        }

        return res.status(201).json({
            message: "message sent successfully",
            data: message
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }

};



const getMessages = async (req, res) => {

    try {

        const { conversationid } = req.params;

        const messages = await Msgmodel.find({ conversationid }).populate("sender", "-password").sort({ createdAt: 1 });

        return res.status(200).json({
            message: "messages fetched successfully",
            data: messages
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }

};


const getallmsg = async (req, res) => {

    try {
        const sender = req.user.id;

        
        const conversations = await chatmodel.find({
            participants: sender,
            isgroup: false
        }).populate("participants", "name username");

        if (!conversations.length) {
            return res.status(200).json({ data: [] });
        }

        const conversationIds = conversations.map(chat => chat._id);

        
        const messages = await Msgmodel.find({
            conversationid: { $in: conversationIds }
        }).sort({ createdAt: -1 });

        
        const result = conversations.map(chat => {

            const otherUser = chat.participants.find(
                user => user._id.toString() !== sender.toString()
            );

            const chatMessages = messages.filter(
                message =>
                    message.conversationid.toString() === chat._id.toString()
            );

            return {
                conversationid: chat._id,
                user: otherUser,
                messages: chatMessages
            };
        });

        return res.status(200).json({
            data: result
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }
};


export { sendMessage, getMessages, getallmsg }
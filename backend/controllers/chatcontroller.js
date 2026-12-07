import chatmodel from "../models/chatmodel.js"

const createChat = async (req, res) => {

    try {

        const senderId = req.user.id;

        const { receiverId } = req.body;

        if (!receiverId) {
            return res.status(400).json({
                message: "receiver id required"
            });
        }

        if (!senderId || !receiverId) {
            return res.status(400).json({
                message: "all fields are required"
            });
        }


        if (senderId === receiverId) {
            return res.status(400).json({
                message: "you cannot chat with yourself"
            });
        }


        const existingChat = await chatmodel.findOne({
            isgroup: false,
            participants: {
                $all: [senderId, receiverId]
            }
        });

        if (existingChat) {
            return res.status(200).json({
                message: "chat already exists",
                data: existingChat
            });
        }

        // Create chat

        const newChat = await chatmodel.create({
            participants: [senderId, receiverId]
        });

        return res.status(201).json({
            message: "chat created successfully",
            data: newChat
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }

};



const getUserChat = async (req, res) => {

    try {

        const userId = req.user.id;

        const chats = await chatmodel
            .find({
                participants: userId
            })
            .populate("participants", "-password")
            .populate("lastmessage");

        if (!chats.length) {
            return res.status(404).json({
                message: "No chats found"
            });
        }

        return res.status(200).json({
            message: "Chats fetched successfully",
            data: chats
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }

};



export { createChat, getUserChat }
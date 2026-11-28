import chatmodel from "../models/chatmodel"

 export const createChat = async (req, res) => {

    try {

        const { senderId, receiverId } = req.body;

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



const getUserChat = async()=>{

}

const getSingleChat = async()=>{

}
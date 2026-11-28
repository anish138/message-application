import UserModel from "../models/usersmodel.js";
import { comparehash } from "../utils/hashpassword.js";
import { deletecookie } from "./cookiecontroller.js";
import { accessverify } from "../middleware/jwtverify.js";


const getusers = async () => {

    try {
        const users = await UserModel.find().populate("msgid", '-password')

        if (!users) {
            return res.status(404).json({ message: "data is not found" })
        }

        return res.status(200).json({ message: "data get successfully", data: users })
    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }

}

const getsingleuser = async () => {

    try {
        const { email } = req.body

        const users = await UserModel.findOne({ email: email }).select("password")

        if (!users) {
            return res.status(404).json({ message: "user is not found" })
        }

        return res.status(200).json({ message: "user get successfully", data: users })
    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }
}



const deleteuser = async () => {

    try {

        const { username, email, password } = req.body

        if (!username || !email || !password) {
            return res.status(404).json({ message: "all field are required" })
        }

        const users = await UserModel.findOne({ email: email })

        if (!users) {
            return res.status(404).json({ message: "user is not found" })
        }

        await comparehash(password,users.password);

        await accessverify();

        deletecookie(res);

        return res.status(200).json({ message: "account delete successfully" })
    }
    catch (error) {
        return res.status(400).json({ message: error.message })
    }
}


export {getusers,getsingleuser,deleteuser}
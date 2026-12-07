import UserModel from "../models/usersmodel.js";
import { comparehash } from "../utils/hashpassword.js";
import { deletecookie } from "./cookiecontroller.js";



const getusers = async (req, res) => {

    try {
        const users = await UserModel.find().select("-password");

        console.log(users)

        if (!users.length) {
            return res.status(404).json({ message: "data is not found" });
        }

        return res.status(200).json({ message: "data get successfully", data: users });
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }

}

const getsingleuser = async (req, res) => {

    try {

        const users = await UserModel.findById(req.params.id).select("-password")

        if (!users) {
            return res.status(404).json({ message: "user is not found" })
        }

        return res.status(200).json({ message: "user get successfully", data: users })
    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }
}



const deleteuser = async (req, res) => {

    try {

        const { username, email, password } = req.body

        if (!username || !email || !password) {
            return res.status(404).json({ message: "all field are required" })
        }

        const trimusername = username.trim();

        const trimemail = email.trim();

        const users = await UserModel.findOne({ email: trimemail })

        if (!users) {
            return res.status(404).json({ message: "user is not found" })
        }

        if (users.username !== trimusername) {
            return res.status(401).json({ message: "invalid username" })
        }

        await comparehash(password, users.password);

        await UserModel.findByIdAndDelete(users._id);

        deletecookie(res);

        return res.status(200).json({ message: "account delete successfully" })
    }
    catch (error) {
        return res.status(400).json({ message: error.message })
    }
}


export { getusers, getsingleuser, deleteuser }
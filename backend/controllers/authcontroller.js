import UserModel from "../models/usersmodel.js";
import { hashingpassword } from "../utils/hashpassword.js";
import { accesstoken, refreshtoken } from "../utils/genratetoken.js";
import { setcookies } from "./cookiecontroller.js";
import { comparehash } from "../utils/hashpassword.js";
import { deletecookie } from "./cookiecontroller.js";


const Registeruser = async (req, res) => {

    try {
        const { name, username, email, password } = req.body

        if (!name || !username || !email || !password) {
            return res.status(400).json({ message: "all field are required" })
        }

        const error = {}

        const trimname = name.trim()

        const trimusername = username.trim()

        const trimemail = email.trim()

        const usernameregex = /^[a-zA-Z0-9_]{4,30}$/;

        const emailregex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        const passwordregex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/; 

        console.log(trimname,trimusername,trimemail,password)

        if (trimname.length < 3) {
            error.nameerr = "name must be 3 charecter atlest"
        }

        if (!usernameregex.test(trimusername)) {
            error.usernameerr = "Username must be 4-30 characters long and contain only letters, numbers, and underscores"
        }

        if (!emailregex.test(trimemail)) {
            error.emailerr = "invalid email"
        }

        if (!passwordregex.test(password)) {
            error.passerr = "Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character"
        }

        if (Object.keys(error).length > 0) {
            return res.status(400).json({ message: error })
        }
        
        const hashpassword = await hashingpassword(password)

        console.log(hashpassword)

        const users = await UserModel.create({ name: name, username: username, email: email, password: hashpassword })

        console.log(users)
        if (!users) {
            return res.status(404).json({ message: "invalid request" })
        }

        const asctoken = await accesstoken(users._id, users.email)

        const reftoken = await refreshtoken(users._id, users.email)

        console.log(users._id, users.username, reftoken,asctoken)

        setcookies(res, users._id, users.username, reftoken,asctoken)

        

        return res.status(200).json({ message: "Register successfully" }) 
    }
    catch (error) {
        return res.status(400).json({ message: error.message })
    }
}

const Loginuser = async (req, res) => {

    try {

        const { email, password } = req.body

        if (!email || !password) {
            return res.status(404).json({ message: "all field are required" })
        }

        const emailtrim = email.trim()

        const users = await UserModel.findOne({ email: emailtrim });

        if (!users) {
            return res.status(404).json({ message: "invalid email" })
        }

         const chek =   await comparehash(password, users.password);

         if(!chek){
            return res.status(401).json({message:"invalid passsword"})
         }


        const asctoken = await accesstoken(users._id, users.email)

        const reftoken = await refreshtoken(users._id, users.email)

        setcookies(res, users._id, users.username, reftoken,asctoken);

        return res.status(201).json({ message: "User Login successfully" })
    }
    catch (error) {
        return res.status(400).json({ message: error.message })
    }
}

const logoutuser = async (req, res) => {

    try {
        const refresh = req.cookies.reftoken

        if (refresh){
            await deletecookie(res)
        }

        return res.status(200).json({message:"Logged Out successfully"})

    }
    catch (error) {

        return res.status(500).json({message:error.message})
    }
}


export { Registeruser, Loginuser, logoutuser }
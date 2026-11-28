
const setcookies = (res, id, username, token) => {

    try {
        res.cookie("token", token, { httpOnly: true, secure: true, sameSite: "none" })
        res.cookie("userId", id, { httpOnly: true, secure: true, sameSite: "none" })
        res.cookie("username", username, { httpOnly: true, secure: true, sameSite: "none" })

    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }
}


const deletecookie = (res) => {

    try {

        res.clearCookie("token", { httpOnly: true, secure: true, sameSite: "none" }),
            res.clearCookie("userId", { httpOnly: true, secure: true, sameSite: "none" }),
            res.clearCookie("username", { httpOnly: true, secure: true, sameSite: "none" })

        
    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

export { setcookies, deletecookie }
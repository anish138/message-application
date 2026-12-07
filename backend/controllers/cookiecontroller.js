
const setcookies = (res, id, username, reftoken, acctoken) => {

    try {

        res.cookie("reftoken", reftoken, { httpOnly: true, secure: true, sameSite: "none" })
        res.cookie("acctoken", acctoken, { httpOnly: true, secure: true, sameSite: "none" })
        res.cookie("userId", id, { httpOnly: true, secure: true, sameSite: "none" })
        res.cookie("username", username, { httpOnly: true, secure: true, sameSite: "none" })

    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }
}


const deletecookie = (res) => {

    try {

        res.clearCookie("reftoken", { httpOnly: true, secure: true, sameSite: "none" }),
            res.clearCookie("acctoken", { httpOnly: true, secure: true, sameSite: "none" }),
            res.clearCookie("userId", { httpOnly: true, secure: true, sameSite: "none" }),
            res.clearCookie("username", { httpOnly: true, secure: true, sameSite: "none" })


    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

export { setcookies, deletecookie }
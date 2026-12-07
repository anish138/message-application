import jwt from "jsonwebtoken";

const accessverify = async (req,res, next) => {

    try {
        const tokencookie = req.cookies.acctoken

        if (!tokencookie) {
            return res.status(401).json({ message: "access token missing" })
        }

        jwt.verify(tokencookie, process.env.ACCESS_SECRET_KEY, (error, decoded) => {
            if (error) {
                return res.status(401).json({ message: "invalid expire token" })
            }

            req.user = decoded

            next()
        })
    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }
}


const refreshverify = async (req, res, next) => {

    try {
        const tokencookie = req.cookies.reftoken

        if (!tokencookie) {
            return res.status(401).json({ message: "missing refresh token" })
        }

        jwt.verify(tokencookie, process.env.REFRESH_SECRET_KEY, (error, decoded) => {
            if (error) {
                return res.status(400).json({ message: "invalid expire token" })
            }


            console.log(decoded);

            req.user = decoded

            next()
        })
    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }
}


export { accessverify, refreshverify }
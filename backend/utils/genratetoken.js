import jwt from "jsonwebtoken"
const accesstoken = async (id, email) => {

    try {

        const payload = {
            id: id,
            email: email
        }

        return await jwt.sign(payload, process.env.ACCESS_SECRET_KEY, { expiresIn: "15m" })

    }
    catch (error) {
        throw new Error(error.message)
    }
}


const refreshtoken = async (id, email) => {

    try {

        const payload = {
            id: id,
            email: email
        }

        return await jwt.sign(payload, process.env.REFRESH_SECRET_KEY, { expiresIn: "7d" })

    }
    catch (error) {
        throw new Error(error.message)
    }
}

export { refreshtoken, accesstoken }


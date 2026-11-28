import bcrypt from "bcrypt"

const Salt = 10;

const hashingpassword = async (password) => {

    try {
        return await bcrypt.hash(password, Salt)

    }
    catch (error) {
        throw new Error("hassing error")
    }

}


const comparehash = async (password, hash) => {

    try {
        return await bcrypt.compare(password, hash)
    }
    catch (error) {
        throw new Error("password compare error")
    }
}



export { hashingpassword, comparehash }
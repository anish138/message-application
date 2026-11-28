import { refreshverify } from "../middleware/jwtverify.js"
import { accesstoken } from "../utils/genratetoken.js"


const refresAccessToken = async (req, res) => {

    try {
      const token =   await refreshverify()

      console.log("return refreshverify",token)

      if(!token){
        return res.status(403).json({message:"invalid refresh token"})
      }

      const asctoken =   await accesstoken(token.id,token.email)

      console.log("refresAccessToken",asctoken)

      return res.status(200).json({mesage:"new token create successfully",token:asctoken})
    }
    catch (error) {
        return res.status(500).json({message:error.mesage})
    }
}

export default refresAccessToken
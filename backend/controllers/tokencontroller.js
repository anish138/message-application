import { accesstoken } from "../utils/genratetoken.js"


const refresAccessToken = async (req, res) => {

  try {

    const DecodedData = req.user

    console.log("return refreshverify", DecodedData)

    if (!DecodedData) {
      return res.status(401).json({ message: " refresh token missing" })
    }

    const acctoken = await accesstoken(DecodedData.id, DecodedData.email)

    res.cookie("acctoken", acctoken, { httpOnly: true, secure: true, sameSite: "none" })

    return res.status(200).json({ message: "Access token refreshed successfully" })
  }
  catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export default refresAccessToken
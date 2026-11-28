import jwt from "jsonwebtoken";

const accessverify = async (res,req,next) => {

    try{
        const authHeader = req.headers["authorization"]

        const token = authHeader.split(' ')[1];

        if(!token){
            return res.status(401).json({message:"access token missing"})
        }

        jwt.verify(token,process.env.ACCESS_SECRET_KEY,(error,decoded)=>{
            if(error){
                return res.status(400).json({message:"invalid expire token"})
            }

            req.user = decoded

            next()
        })
    }
    catch(error){
        return res.status(500).json({message:error.message})
    }
}


const refreshverify = async (req,res,next) => {

    try{
        const tokencookie = req.cookies.token

        if(!tokencookie){
            return res.status(409).json({message:"unathorized token"})
        }

        jwt.verify(tokencookie,process.env.REFRESH_SECRET_KEY,(error,decoded)=>{
            if(error){
                return res.status(400).json({message:"invalid expire token"})
            }

            req.user = decoded

            next()
        })
    }
    catch(error){
        return res.status(500).json({message:error.message})
    }
}


export  {accessverify,refreshverify}
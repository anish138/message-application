
import express from "express"
import { getusers,getsingleuser,deleteuser  } from "../controllers/usercontroller.js";
import { accessverify } from "../middleware/jwtverify.js";


const userroute = express.Router();

userroute.get("/users",accessverify,getusers);

userroute.get("/users/:id",accessverify,getsingleuser);

userroute.delete("/users/:id",accessverify,deleteuser);

export default userroute;



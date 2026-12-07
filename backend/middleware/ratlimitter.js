import ratlimit from "express-rate-limit";

const Loginlimit = ratlimit({
    windowMs: 10 * 60 * 1000,
    max: 10,
    message:{error:"Too many requests. please try agin later"}
})


const RegisterLimit = ratlimit({
    windowMs: 10 * 60 * 1000,
    max: 5,
    message:{error:"Too many requests. please try agin later"}
})



export { Loginlimit, RegisterLimit }
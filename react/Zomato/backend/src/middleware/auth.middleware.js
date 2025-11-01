const foodPartnerModel = require("../models/foodpartner.model")
const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")


async function authFoodPartnerMiddelware(req,res,next) {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"Please Login first"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);//verify token will get foodpartner ki id
        const foodPartner = await foodPartnerModel.findById(decoded._id);
        req.foodPartner = foodPartner  //we are creating new property
        next()
    }catch(err){
        return res.status(401).json({
            message:"Invalid token"
        })
    }
}
//middelware for the user
async function authUserMiddelware(req,res,next) {
    const token = req.cookies.token;
    if(!token){
        return res.status(400).json({
            message:"Login first"
        })
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const user = await userModel.findById({_id:decoded._id});
        req.user = user
        next()
    }
    catch(err){
        return res.status(400).json({
            message:"Invalid Token"
        })
    }
}


module.exports = {
    authFoodPartnerMiddelware,
    authUserMiddelware
}
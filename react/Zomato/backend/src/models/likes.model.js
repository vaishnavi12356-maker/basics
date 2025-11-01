const mongoose = require("mongoose")

const likesSchema = mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    foodItem:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "food",
        required: true
    },
    likeCount:{
        type:Number,
        default:0
    }
},{timestamps:true})
    


const Like = mongoose.model("like",likesSchema)
module.exports = Like;
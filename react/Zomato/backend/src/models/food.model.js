// const mongoose = require("mongoose")

// const foodSchema = mongoose.Schema({
//     name:{
//         type:String,
//         required:true
//     },
//     video:{
//         type:String,
//         required:true,
//     },
//     description:{
//         type:String,
//     },
//     foodPartner:{
//         type:mongoose.Schema.Types.ObjectId,
//         ref:"foodpartner"
//     },likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "user",default:[] }], // <--- new
//   saves: [{ type: mongoose.Schema.Types.ObjectId, ref: "user" ,default:[] }], // <--- new

// })


// const foodModel = mongoose.model('food',foodSchema)

// module.exports = foodModel;
const mongoose = require("mongoose");

const foodSchema = mongoose.Schema({
  name: { type: String, required: true },
  video: { type: String, required: true },
  description: { type: String },
  foodPartner: { type: mongoose.Schema.Types.ObjectId, ref: "foodpartner" },

  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "user", default: [] }],
  saves: [{ type: mongoose.Schema.Types.ObjectId, ref: "user", default: [] }],

  likeCount: { type: Number, default: 0 },    // <-- add this
  savesCount: { type: Number, default: 0 },   // <-- add this
  commentsCount: { type: Number, default: 0 } // optional if you handle comments
}, { timestamps: true });

const foodModel = mongoose.model('food', foodSchema);
module.exports = foodModel;

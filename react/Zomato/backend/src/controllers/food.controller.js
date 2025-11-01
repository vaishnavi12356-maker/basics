const foodModel = require("../models/food.model")
//frontend video uploded and description and name given  for that,,that we will add to database
const path = require("path");
//for that we are crreating the controller
const likeModel = require("../models/likes.model")
const saveModel = require("../models/save.model")
const storageService = require('../services/storage.service')
const {v4:uuid } = require("uuid")
async function createFood(req,res) {
 console.log(req.foodPartner);
 console.log(req.body);
 console.log(req.file);
  const fileExt = path.extname(req.file.originalname);
 const fileUplodedResult = await storageService.uploadFile(req.file.buffer,uuid()+fileExt)
const foodItem = await foodModel.create({  //creating fooditem in database
    name:req.body.name,
    description:req.body.description,
    video:fileUplodedResult.url,
    foodPartner:req.foodPartner._id

}) 
//201 new resource creation
 res.status(201).json({
    message:"Food item created successfully",
    food:foodItem
 })

 
}

async function getFoodItems(req,res) {
    const foodItem = await foodModel.find({});
    res.status(200).json({
        message:"FoodItems fetached Successfully",
        foodItem
    })
}
async function likeFood(req,res) {
    const {foodId} = req.body;
    const user = req.user;  //user ko nikalo req se
    const isAlreadyLiked = await likeModel.findOne({
        user:user._id,
        foodItem:foodId
    })

    if(isAlreadyLiked){
        await likeModel.deleteOne({
            user:user._id,
            foodItem:foodId
        })
    await foodModel.findByIdAndUpdate(foodId,{
        $inc:{likeCount:-1}
    }) //decrement the like count

        return res.status(200).json({
            message:"Food unliked Successfully."
        })
    }

    const like = await likeModel.create({
        user:user._id,
        foodItem:foodId
    })
         await foodModel.findByIdAndUpdate(foodId,{
        $inc:{likeCount: 1}
    })
    return res.status(200).json({
        message:"Food liked Successfully",
        like
    })
}

async function saveFood(req, res) {
  const { foodId } = req.body;
  const user = req.user;

  const isAlreadySaved = await saveModel.findOne({
    user: user._id,
    food: foodId,
  });

  if (isAlreadySaved) {
    await saveModel.deleteOne({
      user: user._id,
      food: foodId,
    });

    return res.status(200).json({
      message: "Food unsaved successfully.",
    });
  }

  const save = await saveModel.create({
    user: user._id,
    food: foodId,
  });

  return res.status(200).json({
    message: "Food saved successfully.",
    save,
  });
}

async function commentFood(req, res) {
  const { foodId, text } = req.body;
  const user = req.user;

  const comment = await commentModel.create({
    user: user._id,
    food: foodId,
    text,
  });

  await foodModel.findByIdAndUpdate(foodId, {
    $inc: { commentsCount: 1 },
  });

  return res.status(201).json({
    message: "Comment added successfully.",
    comment,
  });
}


module.exports = {
    createFood,
    getFoodItems,
    likeFood,
    saveFood,
    commentFood

}

//dough file = whatever the interaction is there between the server and the database is done through this file
//validation == checking wheter data is coming in 
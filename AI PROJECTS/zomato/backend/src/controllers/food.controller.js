const foodModel = require("../models/food.model")
//frontend video uploded and description and name given  for that,,that we will add to database

//for that we are crreating the controller
const storageService = require('../services/storage.service')
const {v4:uuid } = require("uuid")
async function createFood(req,res) {
 console.log(req.foodPartner);
 console.log(req.body);
 console.log(req.file);
 const fileUplodedResult = await storageService.uploadFile(req.file.buffer,uuid())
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

module.exports = {
    createFood,
    getFoodItems

}

//dough file = whatever the interaction is there between the server and the database is done through this file
//validation == checking wheter data is coming in 
const express = require("express")

const router = express.Router()
const authController = require("../controllers/auth.controller")
//api
//userAuth api
router.post('/user/register',authController.registerUser);
router.post('/user/login',authController.loginUser);
router.get('/user/logout',authController.logoutUser)

//food userAuth api
router.post('/food-partner/register',authController.registerFoodPartner)
router.post('/food-partner/login',authController.loginFoodPartner)
router.get('/food-partner/logout',authController.logoutFoodUser)
module.exports = router
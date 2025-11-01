const express = require("express");
const foodController = require("../controllers/food.controller");
const authMiddleware = require("../middleware/auth.middleware");
const router = express.Router();
const multer = require("multer");
//post /api/food/[protected] route

const upload = multer({
  storage: multer.memoryStorage(),
}); //read the file and lept in req.body(buffer) actual file ka data

router.post(
  "/",
  authMiddleware.authFoodPartnerMiddelware,
  upload.single("video"), //frontend main se kis field se data aa raha hai uska nam in this scenario we are uploading video with video variable
  foodController.createFood
);

//GET /api/food/[protected] for user
router.get("/", authMiddleware.authUserMiddelware, foodController.getFoodItems);
router.post(
  "/like",
  authMiddleware.authUserMiddelware,
  foodController.likeFood
);

router.post('/save',authMiddleware.authUserMiddelware,foodController.saveFood)
//GET /api/food/partner for food partner to get their food items
module.exports = router;

const express = require('express');
const aiController = require('../controllers/ai.controller')
const router  = express.Router();

router.post("/get-review",aiController.getReview )//user send the prompt through this route ,by chanse if no prompt then send the msg
module.exports = router;
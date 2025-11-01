const aiService = require("../services/ai.service")//required the ai service in this function


module.exports.getReview= async(req,res)=>{
    
    try{
        const code = req.body.code;
        if(!code){//checking if we got prompt if no then send the msg
        return res.status(400).send("Prompt is required")
    }
    const review = await aiService(code); // if we got the prompt send it to the function aiservice
    res.send(review);}//sending respnse back to user
    catch(err){
        console.error("AI review error:", err);
    res.status(500).send("Something went wrong" );
    }
}
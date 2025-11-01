const express=require('express')
const aiRoutes = require('./routes/ai.routes')
const app = express()  //server new instance
const cors = require('cors')
app.get('/',(req,res)=>{
    res.send("Hello Guys!")//test route
})
app.use(cors())
app.use(express.json())
app.use('/ai',aiRoutes)//any request with ai gets to the aiRoutes
module.exports = app; 

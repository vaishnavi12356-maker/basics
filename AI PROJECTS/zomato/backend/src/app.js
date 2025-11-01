//role - create server

const express = require("express")
const cookieParser = require("cookie-parser")
const authRoutes = require("../src/routes/auth.routes");
const foodRoutes = require("../src/routes/food.routes")
const foodModel = require("./models/food.model");
const cors = require("cors");
//created 
const app = express();
require("dotenv").config();
app.use(cookieParser());
app.use(express.json());//express is not able to read the data from the request thats why we use the .json() to make it readable
//created instance
app.use(cors({
    origin:["http://localhost:5173"],//frontend
    methods:["GET","POST","PUT","DELETE"],
    credentials:true //cookies ko allow karne ke liye
}))
app.get('/',(req,res)=>{
    res.send("Hi")
})


//middelware
app.use('/api/auth',authRoutes)//application exist the authentication related prefix
app.use('/api/food',foodRoutes)
module.exports = app
// exported the app

// create server
// const express = require('express');
// const cookieParser = require('cookie-parser');
// const authRoutes = require('./routes/auth.routes');
// const foodRoutes = require('./routes/food.routes');
// const foodPartnerRoutes = require('./routes/food-partner.routes');
// const cors = require('cors');

// const app = express();
// app.use(cors({
//     origin: "http://localhost:5173",
//     credentials: true
// }));
// app.use(cookieParser());
// app.use(express.json());

// app.get("/", (req, res) => {
//     res.send("Hello World");
// })

// app.use('/api/auth', authRoutes);
// app.use('/api/food', foodRoutes);
// app.use('/api/food-partner', foodPartnerRoutes);

// module.exports = app;
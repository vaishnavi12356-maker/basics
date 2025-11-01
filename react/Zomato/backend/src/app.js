//role - create server

const express = require("express")
const cookieParser = require("cookie-parser")
const authRoutes = require("../src/routes/auth.routes");
const foodRoutes = require("../src/routes/food.routes")
const foodModel = require("./models/food.model");
const foodPartnerRoutes = require("./routes/food-partner.routes");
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
app.use('/api/food-partner', foodPartnerRoutes) 
module.exports = app
//exported the app

// // create server
// const express = require('express');
// const cookieParser = require('cookie-parser');
// const authRoutes = require('./routes/auth.routes');
// const foodRoutes = require('./routes/food.routes');
// const foodPartnerRoutes = require('./routes/food-partner.routes');
// const cors = require('cors');

// const app = express();
// // ✅ CORS config
// const corsOptions = {
//   origin: "http://localhost:5173", // frontend origin
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"],
//   credentials: true, // allow cookies / auth headers
// };
// app.use(cors(corsOptions));
// app.options("*", cors(corsOptions));
// app.use(cookieParser());
// app.use(express.json());

// app.get("/", (req, res) => {
//     res.send("Hello World");
// })

// app.use('/api/auth', authRoutes);
// app.use('/api/food', foodRoutes);
// app.use('/api/food-partner', foodPartnerRoutes);

// module.exports = app;
// // const express = require('express');
// // const cookieParser = require('cookie-parser');
// // const authRoutes = require('./routes/auth.routes');
// // const foodRoutes = require('./routes/food.routes');
// // const foodPartnerRoutes = require('./routes/food-partner.routes');
// // const cors = require('cors');

// // const app = express();

// // // ✅ CORS config
// // const corsOptions = {
// //   origin: "http://localhost:5173", // frontend origin
// //   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
// //   allowedHeaders: ["Content-Type", "Authorization"],
// //   credentials: true, // allow cookies / auth headers
// // };
// // app.use(cors(corsOptions));
// // app.options("*", cors(corsOptions)); // handle preflight

// // // ✅ Middlewares
// // app.use(cookieParser());
// // app.use(express.json());

// // // ✅ Test route
// // app.get("/", (req, res) => {
// //   res.send("Hello World");
// // });

// // // ✅ Routes
// // app.use('/api/auth', authRoutes);
// // app.use('/api/food', foodRoutes);
// // app.use('/api/food-partner', foodPartnerRoutes);

// // module.exports = app;

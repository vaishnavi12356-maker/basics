//all of the controllers
const userModel = require("../models/user.model");
const foodPartnerModel = require("../models/foodpartner.model")
require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cookieparser = require("cookie-parser");
async function registerUser(req, res) {
  const { firstname,lastname, email, password } = req.body;
  const isUserAlreadyExist = await userModel.findOne({ email });

  if (isUserAlreadyExist) {
    return res.status(400).json({
      message: "User alredy exists",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await userModel.create({
    firstname,
    lastname,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );
  res.cookie("token", token);
  res.status(200).json({
    message: "User created successfully",
    user: {
      _id: user._id,
      email: user.email,
      firstname: user.firstname,
      lastname: user.lastname,
    },
  });
}

async function loginUser(req,res) {
    const {email,password} = req.body;
    const user = await userModel.findOne({
        email:email
    });
    if(!user){
       return  res.status(400).json({message:"Email or Password is Invalid"})
    }

    const isPasswordValid = await bcrypt.compare(password,user.password);
    if(!isPasswordValid){
               return  res.status(400).json({message:"Email or Password is Invalid"})

    }
    const token = jwt.sign({
        _id:user.id
    }, process.env.JWT_SECRET
)
    res.cookie("token",token);
    res.status(200).json({
    message: "User loggedin successfully",
    user: {
      _id: user._id,
      email: user.email,
      firstname: user.firstname,
      lastname: user.lastname,
    },
  });

}

function logoutUser(req,res) {
    res.clearCookie("token");
    res.status(200).json({
        message:"User logged out successfully."
    })
}

async function registerFoodPartner(req,res) {
    const { name, email,password ,contactName,phone,address} = req.body;

    const isValidFoodUser = await foodPartnerModel.findOne({
        email:email
    })

    if(isValidFoodUser){
        return res.status(400).json({
            message:"User already exist."
        })
    }

    const hashedPassword = await bcrypt.hash(password,10);
    const fooduser = await foodPartnerModel.create({
        name,email,password:hashedPassword,contactName,phone,address
    })

    const token = jwt.sign(
        {_id:fooduser._id},
        process.env.JWT_SECRET
    )
    res.cookie("token",token);
    res.status(200).json({
    message: "User created successfully",
    user: {
      _id: fooduser._id,
      email: fooduser.email,
      name: fooduser.fullname,
      contactName: fooduser.contactName,
      phone: fooduser.phone,
      address: fooduser.address
    },
  });

    
}
async function loginFoodPartner(req,res) {
    const { email,password } = req.body;

    const foodUser = await foodPartnerModel.findOne({
        email:email
    })

    if(!foodUser){
        return res.status(400).json({
            message:"Email or Password is incorrect."
        })
    }

    const isValidPassword = await bcrypt.compare(password,foodUser.password);
    if(!isValidPassword){
        return res.status(400).json({
            message:"Email or Password is incorrect."
        })
    }

    const token = jwt.sign(
        {_id:foodUser._id},
        process.env.JWT_SECRET
    )
    res.cookie("token",token);
    res.status(200).json({
    message: "User LoggedIn successfully",
    user: {
      _id: foodUser._id,
      email: foodUser.email,
      name: foodUser.name,
    },
  });

    
}
function logoutFoodUser(req,res) {
    res.clearCookie("token");
    res.status(200).json({
        message:"User logged out successfully."
    })
}
module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodUser
};

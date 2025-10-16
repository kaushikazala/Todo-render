const express = require("express");
const { UserModel } = require("../models/userModel");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const userRouter = express.Router();

userRouter.post("/", async (req, res) => {
  let {userName,email,password} = req.body
  //console.log("pass",typeof password)
  password = await bcrypt.hash(password,10)
  try {
    await UserModel.create({userName,email,password});
    return res.status(201).json({
      message: "user registration succesfully",
    });
  } catch (error) {
    return res.status(400).json({
      message: error,
    });
  }
});

userRouter.post("/login",async (req,res)=>{
  const {email,password} = req.body
  let userData = await UserModel.findOne({email})
  if (userData){
    bcrypt.compare(password,userData.password,(error,result)=>{
      if(result){
        let token = jwt.sign(
          {userData,exp:Math.floor(Date.now() / 1000) + 60 * 60},
          process.env.SECRET_KEY
        )
        console.log(token)
        res.status(200).json({
          message:"login successsfully",
          token:token
        })
      }else{
        res.status(400).json({
          message:"password is not vaild"
        })
      }
    })
  }
})

userRouter.get("/", async (req, res) => {
  try {
    let userData = await UserModel.find({});
    return res.status(200).json({
      message: userData,
    });
  } catch (error) {
    return res.status(400).json({
      message: error,
    });
  }
});

userRouter.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await UserModel.findByIdAndDelete(id);
    return res.status(200).json({
      message: "user delted successfully",
    });
  } catch (error) {
    return res.status(400).json({
      message: error,
    });
  }
});

userRouter.patch("/:id",async(req,res)=>{
    try {
        const id = req.params.id
        await UserModel.findByIdAndUpdate(id,req.body)
        return res.send(200).json({
            message:"user update successfully"
        })
    } catch (error) {
         return res.status(400).json({
      message: error,   
    });
    }
})

module.exports = { userRouter };
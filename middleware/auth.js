const  jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    let token = req.header.authorization
    if(!token){
      return res.status(401).json({message:"unauthorized"})
    }
    let decoded = jwt.verify(token.split(" ")[1],process.env.SECRET_KEY)
    if(!decoded){
      return res.status(401).json({message:"unauthorized"})
    }
    req.body.authorId = decoded.userData.id
    next()
  } catch (error) {
    return res.status(401).json({ message: error });
  }
};

module.exports = { auth };
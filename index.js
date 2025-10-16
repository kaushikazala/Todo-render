const express = require("express")
const { db } = require("./config/db")
const { userRouter } = require("./routes/userRouters")
const { auth } = require("./middleware/auth")
const { todolistRouter } = require("./routes/todolistRoute")
const cors = require("cors")
const app = express()
require("dotenv").config()
const PORTnum = process.env.PORT

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cors())
app.use("/user",userRouter)

app.use(auth)

app.use("/todolist",todolistRouter)

app.listen(PORTnum,(err)=>{
    if(err){
        console.log("server is not running", PORTnum )
        return
    }
    db()
    console.log("server is running", PORTnum)
})

let express=require("express")
const authController = require("../../controllers/web/authController")
const multer = require("multer")
let userRoutes=express.Router()
let storage =multer.diskStorage(
    {
        destination:(req,file,cb)=>{
            cb(null,"uploads/user")
        },
        filename:(req,file,cb)=>{
            cb(null,Date.now()+file.originalname)
        }
    }
)

userRoutes.post('/register',authController.register)
userRoutes.post('/login',authController.login)

module.exports={userRoutes}
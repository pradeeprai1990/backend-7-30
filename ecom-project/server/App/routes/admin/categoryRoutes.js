
let express=require("express")
const categoryController = require("../../controllers/admin/categoryController")
let categoryRoute=express.Router()
let multer=require("multer")

let storage =multer.diskStorage(
    {
        destination:(req,file,cb)=>{
            cb(null,"uploads/category")
        },
        filename:(req,file,cb)=>{
            cb(null,Date.now()+file.originalname)
        }
    }
)

 const upload = multer({ storage }) 

//http://localhost:8000/api/admin/category/create
//1.jpg


categoryRoute.post("/create", upload.single('image'),categoryController.create)
categoryRoute.get('/view',categoryController.view)

module.exports=categoryRoute 
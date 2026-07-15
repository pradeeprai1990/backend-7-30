
let express=require("express")
let subcategoryRoute=express.Router()
let multer=require("multer")
const subcategoryController = require("../../controllers/admin/subCategoryController")

let storage =multer.diskStorage(
    {
        destination:(req,file,cb)=>{
            cb(null,"uploads/subcategory")
        },
        filename:(req,file,cb)=>{
            cb(null,Date.now()+file.originalname)
        }
    }
)

 const upload = multer({ storage }) 

//http://localhost:8000/api/admin/category/create
//1.jpg


subcategoryRoute.post("/create", upload.single('image'),subcategoryController.create)
subcategoryRoute.get('/view',subcategoryController.view)
subcategoryRoute.get('/parent',subcategoryController.parent)

//http://localhost:8000/api/admin/subcategory/parent
module.exports=subcategoryRoute 
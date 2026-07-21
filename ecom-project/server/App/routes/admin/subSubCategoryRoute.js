
let express=require("express")
let subSubCategoryRoute=express.Router()
let multer=require("multer")
const categorySubSubController = require("../../controllers/admin/subSubCategoryController")

let storage =multer.diskStorage(
    {
        destination:(req,file,cb)=>{
            cb(null,"uploads/subsubcategory")
        },
        filename:(req,file,cb)=>{
            cb(null,Date.now()+file.originalname)
        }
    }
)

 const upload = multer({ storage }) 


subSubCategoryRoute.get('/parent',categorySubSubController.parent)
subSubCategoryRoute.get('/subCategory/:parentId',categorySubSubController.subCategory)

 subSubCategoryRoute.post("/create", upload.single('image'),categorySubSubController.create)

 
subSubCategoryRoute.get('/view',categorySubSubController.view)
// subSubCategoryRoute.get('/parent',subSubCategoryController.parent)

//http://localhost:8000/api/admin/subsubcategory/parent
module.exports=subSubCategoryRoute 
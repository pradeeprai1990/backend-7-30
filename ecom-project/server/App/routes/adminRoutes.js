let express=require("express")
const colorRoute = require("./admin/colorRoute")
const materialRoute = require("./admin/materialRoute")
const categoryRoute = require("./admin/categoryRoutes")
const subcategoryRoute = require("./admin/subCategoryRoutes")
const subSubCategoryRoute = require("./admin/subSubCategoryRoute")
const productRoute = require("./admin/productRoutes")

let adminRoutes=express.Router()

adminRoutes.use("/color",colorRoute)
adminRoutes.use("/category",categoryRoute)
adminRoutes.use("/subcategory",subcategoryRoute)

adminRoutes.use("/subsubcategory",subSubCategoryRoute)
//http://localhost:8000/api/admin/color


adminRoutes.use("/material",materialRoute)

adminRoutes.use("/product",productRoute)
module.exports=adminRoutes
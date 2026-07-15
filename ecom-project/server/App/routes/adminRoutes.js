let express=require("express")
const colorRoute = require("./admin/colorRoute")
const materialRoute = require("./admin/materialRoute")
const categoryRoute = require("./admin/categoryRoutes")
const subcategoryRoute = require("./admin/subCategoryRoutes")

let adminRoutes=express.Router()

adminRoutes.use("/color",colorRoute)
adminRoutes.use("/category",categoryRoute)
adminRoutes.use("/subcategory",subcategoryRoute)
//http://localhost:8000/api/admin/color


adminRoutes.use("/material",materialRoute)
module.exports=adminRoutes
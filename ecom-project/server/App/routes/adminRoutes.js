let express=require("express")
const colorRoute = require("./admin/colorRoute")
const materialRoute = require("./admin/materialRoute")
const categoryRoute = require("./admin/categoryRoutes")

let adminRoutes=express.Router()

adminRoutes.use("/color",colorRoute)
adminRoutes.use("/category",categoryRoute)
//http://localhost:8000/api/admin/color


adminRoutes.use("/material",materialRoute)
module.exports=adminRoutes
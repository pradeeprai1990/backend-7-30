let express=require("express")
const colorRoute = require("./admin/colorRoute")
const materialRoute = require("./admin/materialRoute")

let adminRoutes=express.Router()

adminRoutes.use("/color",colorRoute)

//http://localhost:8000/api/admin/color


adminRoutes.use("/material",materialRoute)
module.exports=adminRoutes
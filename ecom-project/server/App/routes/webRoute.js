let express=require("express")
const { userRoutes } = require("./web/authRoute")
const { homeRoutes } = require("./web/homeRouter")
const cartRoutes = require("./web/cartRoute")

let webRoutes=express.Router()

webRoutes.use('/auth',userRoutes)
webRoutes.use('/home',homeRoutes)
webRoutes.use('/cart',cartRoutes)
module.exports=webRoutes
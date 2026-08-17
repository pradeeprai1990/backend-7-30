let express = require("express");
const { orderController } = require("../../controllers/web/orderController");
let orderRoute=express.Router()


orderRoute.post('/save-order',orderController.save)

orderRoute.post('/verify-order',orderController.orderVerfiy)

module.exports={orderRoute}
let express = require("express");
const cartController = require("../../controllers/web/cartController");
let cartRoutes=express.Router()


cartRoutes.post('/add-to-cart',cartController.addToCart)

module.exports=cartRoutes
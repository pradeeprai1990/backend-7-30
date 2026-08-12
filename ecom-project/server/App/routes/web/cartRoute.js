let express = require("express");
const cartController = require("../../controllers/web/cartController");
let cartRoutes=express.Router()


cartRoutes.post('/add-to-cart',cartController.addToCart)

cartRoutes.get('/view-cart',cartController.viewCart)
cartRoutes.delete('/delete-cart/:cartId',cartController.deleteCart)

module.exports=cartRoutes
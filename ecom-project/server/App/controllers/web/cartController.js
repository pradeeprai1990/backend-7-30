const cartModel = require("../../models/cartModel");
let jwt = require("jsonwebtoken");
let cartController = {
  addToCart: async (req, res) => {
    let cartObj = { ...req.body };
    let token = req.headers.authorization.split(" ")[1]; //String
    let { id } = jwt.verify(token, process.env.TOKENKEY);
    cartObj["userID"] = id;
    let cartRes = await cartModel.insertOne(cartObj);
    res.send({
      status: 1,
      message: "Data Added in Cart",
    });
    //user Login
  },
  viewCart: async (req, res) => {
    let token = req.headers.authorization.split(" ")[1]; //String

    let { id } = jwt.verify(token, process.env.TOKENKEY);

    let data = await cartModel.find({ userID: id });
    res.send({
      status: 1,
      data,
    });
  },
  deleteCart: async (req, res) => {
    let { cartId } = req.params;
    let data = await cartModel.deleteOne({ _id: cartId });
    res.send({
      status: 1,
      data,
    });
  },
};

module.exports = cartController;

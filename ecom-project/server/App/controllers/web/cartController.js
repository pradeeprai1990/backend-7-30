const cartModel = require("../../models/cartModel");

let cartController = {
  addToCart:async (req, res) => {

    let cartObj={...req.body}
    let token = req.headers.authorization.split(" ")[1]; //String
    let { id } = jwt.verify(token, process.env.TOKENKEY);
    cartObj['userID']=id
    let cartRes=await cartModel.insertOne(cartObj)
    res.send(
        {
            status:1,
            msg:"Data Added in Cart"
        }
    )
    //user Login
  },
};

module.exports = cartController;

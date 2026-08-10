const productModel = require("../../models/productModels");

let homeController = {
  slider: () => {

  },
  review: () => {},
  homeProduct: async (req, res) => {
    let data = await productModel
      .find()
      .populate("parent", "name")
      .populate("subCategory", "name")
      .populate("subsubCategory", "name")
      .populate("colors", "name")
      .populate("material", "name");
    let obj = {
      status: true,
      path: process.env.PRODUCTSTATICPATH,
      data,
      message: "Product Found",
    };

    res.send(obj);
  },
};

module.exports = homeController;

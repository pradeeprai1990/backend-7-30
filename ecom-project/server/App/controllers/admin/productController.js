const { createSlug } = require("../../config/helper");
const categoryModel = require("../../models/categoryModels");
const colorModel = require("../../models/colorModel");
const materialModel = require("../../models/materialModel");
const productModel = require("../../models/productModels");
const subCategoryModel = require("../../models/subCategoryModels");
const subSubCategoryModel = require("../../models/subSubCategoryModel");

let productController = {
  create: async (req, res) => {
    let insertObj = { ...req.body };

    if (req.files.image) {
      insertObj["image"] = req.files.image[0].filename; //'1784731715077buildings-1.jpg',
    }

    if (req.files.backImage) {
      insertObj["backImage"] = req.files.backImage[0].filename; //'1784731715077buildings-1.jpg',
    }

    if (req.files.gallery) {
      insertObj["gallery"] = req.files.gallery.map((obj) => obj.filename); //'1784731715077buildings-1.jpg',
    }

     insertObj["slug"]=createSlug(insertObj.name)

    try {
      let checkProduct = await productModel.findOne({ name: insertObj.name });
      if (checkProduct) {
        res.status(200).json({
          status: 0,
          message: "product Error",
          error: {
            name: "sub product Name Alredy Exist...",
          },
        });
      } else {
        let productRes = await productModel.insertOne(insertObj);
        let obj = {
          status: true,
          message: "product Added",
          productRes,
        };
        res.status(200).json(obj);
      }
    } catch (err) {
      let error = {};
      for (let key in err.errors) {
        error[key] = err.errors[key].message;
      }

      res.send({
        status: 0,
        message: "sub product Error",
        error,
      });
    }
  },
  view: async (req, res) => {
    const orCondition = [];
    if (req.query.name) {
      orCondition.push({ name: new RegExp(req.query.name, "i") });
    }
    let filter = {};
    if (orCondition.length >= 1) {
      filter.$or = orCondition;
    }

    let data = await productModel
      .find(filter)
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
  details:async (req,res)=>{
    let {id}=req.params
    let data = await productModel
      .findOne({_id:id})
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
  parent: async (req, res) => {
    let data = await categoryModel.find({ status: true }).select("name");
    let obj = {
      status: true,
      data,
      message: "product Category Data Found",
    };
    res.send(obj);
  },
  subCategory: async (req, res) => {
    let { parentId } = req.params;
    let data = await subCategoryModel
      .find({ parent: parentId, status: true })
      .select("name");
    let obj = {
      status: true,
      data,
      message: "product SubCategory Data Found",
    };
    res.send(obj);
  },
  subSubCategory: async (req, res) => {
    let { parentId } = req.params; //6a57a279dc1c14e6aeb7224f
    let data = await subSubCategoryModel
      .find({ subCategory: parentId, status: true })
      .select("name");
    let obj = {
      status: true,
      data,
      message: "product SubSubCategory Data Found",
    };
    res.send(obj);
  },
  colors: async (req, res) => {
    let data = await colorModel.find({ status: true }).select("name");
    let obj = {
      status: true,
      data,
      message: "product Color Data Found",
    };
    res.send(obj);
  },
  materials: async (req, res) => {
    let data = await materialModel.find({ status: true }).select("name");
    let obj = {
      status: true,
      data,
      message: "product Material Data Found",
    };
    res.send(obj);
  },
};

module.exports = productController;

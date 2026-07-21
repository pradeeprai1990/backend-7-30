const categoryModel = require("../../models/categoryModels");
const colorModel = require("../../models/colorModel");
const materialModel = require("../../models/materialModel");
const subCategoryModel = require("../../models/subCategoryModels");
const subSubCategoryModel = require("../../models/subSubCategoryModel");

let productController ={
    create: async (req, res) => {
        console.log("req.body", req.body);
        console.log("req.files", req.files);
      
        res.send({
            status: true,
            message: "product Create",
        });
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
        let data = await subCategoryModel.find({ parent: parentId, status: true }).select("name");
        let obj = {
          status: true,
          data,
          message: "product SubCategory Data Found",
        };
        res.send(obj);
    },
    subSubCategory: async (req, res) => {
        let { parentId } = req.params; //6a57a279dc1c14e6aeb7224f
        let data = await subSubCategoryModel.find({ subCategory: parentId, status: true }).select("name");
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
    }
}

module.exports=productController
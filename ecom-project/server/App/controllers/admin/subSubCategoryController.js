const { createSlug } = require("../../config/helper");
const categoryModel = require("../../models/categoryModels");
const subCategoryModel = require("../../models/subCategoryModels");
const subSubCategoryModel = require("../../models/subSubCategoryModel");

let categorySubSubController = {
  parent: (req, res) => {
    categoryModel
      .find({ status: true })
      .select("name")
      .then((catRes) => {
        res.send({
          status: true,
          message: "Category Found",
          data: catRes,
        });
      })
      .catch((err) => {
        res.send({
          status: false,
          message: "Category Error",
        });
      });
  },
  subCategory: async (req, res) => {
    let { parentId } = req.params; //6a510d3af0e57eff21b24464
    let data = await subCategoryModel.find({ parent: parentId }).select("name");
    res.send({
      status: true,
      message: "Sub Category Found",
      data,
    });
  },
  create: async (req, res) => {
    let { name, order, parent, subCategory } = req.body;
    let insertObj = {
      name,
      order,
      parent,
      subCategory,
    };
    if (req.file) {
      if (req.file.filename) {
        insertObj["image"] = req.file.filename;
      }
    }
    try {
         insertObj["slug"]=createSlug(insertObj.name)
      
      let checkSubsubSameCategory = await subSubCategoryModel.findOne({ name });
      if (checkSubsubSameCategory) {
        res.status(200).json({
          status: 0,
          message: "sub sub category Error",
          error: {
            name: "sub sub category Name Alredy Exist...",
          },
        });
      } else {
        let subsubcategoryRes = await subSubCategoryModel.insertOne(insertObj);
        let obj = {
          status: true,
          message: "sub sub category Added",
          subsubcategoryRes,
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
        message: "sub sub category Error",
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

    let data = await subSubCategoryModel
      .find(filter)
      .populate("parent", "name")
      .populate("subCategory", "name");
    let obj = {
      status: true,
      path: process.env.SUBSUBCATEGORYSTATICPATH,
      data,
      message: "Sub SUB Category Found",
    };

    res.send(obj);
  },
  parent: async (req, res) => {
    let data = await categoryModel.find({ status: true }).select("name");
    let obj = {
      status: true,

      data,
      message: "Parent Category Found",
    };
    res.send(obj);
  },
};

module.exports = categorySubSubController;

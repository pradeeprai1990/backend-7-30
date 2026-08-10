const { createSlug } = require("../../config/helper");
const categoryModel = require("../../models/categoryModels");
const subCategoryModel = require("../../models/subCategoryModels");

let subcategoryController = {
  create: async (req, res) => {
    let { name, order, parent } = req.body;
    let insertObj = {
      name,
      order,
      parent
    };
    if (req.file) {
      if (req.file.filename) {
        insertObj["image"] = req.file.filename;
      }
    }
    try {
         insertObj["slug"]=createSlug(insertObj.name)
      
      let checksubSameCategory = await subCategoryModel.findOne({ name });
      if (checksubSameCategory) {
        res.status(200).json({
          status: 0,
          message: "category Error",
          error: {
            name: "sub category Name Alredy Exist...",
          },
        });

      } else {
        let subcategoryRes = await subCategoryModel.insertOne(insertObj);
        let obj = {
          status: true,
          message: "category Added",
          subcategoryRes,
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
        message: "sub category Error",
        error,
      });
    }
  },
  view: async (req, res) => {
    const orCondition = [];
    if (req.query.name) {
      orCondition.push({ name: new RegExp(req.query.name, "i") })
    }
    let filter = {}
    if (orCondition.length >= 1) {
      filter.$or = orCondition
    }

    let data = await subCategoryModel
    .find(filter)
    .populate('parent','name')
    let obj = {
      status: true,
      path: process.env.SUBCATEGORYSTATICPATH,
      data,
      message: "Sub Category Found",
    };

    res.send(obj);
  },
  parent:async(req,res)=>{
    let data=await categoryModel
    .find({status:true})
    .select("name")
    let obj = {
      status: true,
     
      data,
      message: "Parent Category Found",
    };
    res.send(obj)
  }
};

module.exports = subcategoryController;

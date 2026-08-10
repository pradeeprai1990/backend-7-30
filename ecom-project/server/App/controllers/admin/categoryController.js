const { createSlug } = require("../../config/helper");
const categoryModel = require("../../models/categoryModels");

let categoryController = {
  create: async (req, res) => {
    let { name, order } = req.body;
    let insertObj = {
      name,
      order,
    };
    if (req.file) {
      if (req.file.filename) {
        insertObj["image"] = req.file.filename;
      }
    }
    try {
         insertObj["slug"]=createSlug(insertObj.name)

      let checkSameCategory = await categoryModel.findOne({ name });
      if (checkSameCategory) {
        res.status(200).json({
          status: 0,
          message: "category Error",
          error: {
            name: "category Name Alredy Exist...",
          },
        });
        
      } else {
        let categoryRes = await categoryModel.insertOne(insertObj);
        let obj = {
          status: true,
          message: "category Added",
          categoryRes,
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
        message: "category Error",
        error,
      });
    }
  },
  view:async (req,res)=>{
    const orCondition = [];
    if(req.query.name){
      orCondition.push({name: new RegExp(req.query.name,"i") })
    }
    let filter={}
    if(orCondition.length>=1){
       filter.$or=orCondition
    }
   
    let data = await categoryModel.find(filter)
    let obj = {
      status: true,
      path:process.env.CATEGORYSTATICPATH,
      data,
      message: "Category Found",
    };

    res.send(obj);
  }
};

module.exports = categoryController;

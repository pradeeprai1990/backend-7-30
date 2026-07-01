const materialModel = require("../../models/materialModel");

let materialController = {
  create: async (req, res) => {
    let { name, order } = req.body;

    let insertObj = {
      name,
      order,
    };

    try {
      let materialRes=await materialModel.insertOne(insertObj)
      let obj = {
        status: true,
        message: "material Added",
        materialRes
      };

      res.send(obj);
    } catch (err) {
      res.send(
        {
          status:0,
          message:"material Error",
          err
        }
      )
    }
  },

  view:async (req, res) => {
 
    let data=await materialModel.find()
    let obj = {
      status: true,
     
      message: "material View",
       data
    };

    res.send(obj);
  },

  delete: (req, res) => {
    let obj = {
      status: true,
      message: "material Delete",
    };

    res.send(obj);
  },

  update: (req, res) => {
    let obj = {
      status: true,
      message: "material Update",
    };

    res.send(obj);
  },
};

module.exports = materialController;

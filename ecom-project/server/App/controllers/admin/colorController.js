const colorModel = require("../../models/colorModel");

let colorController = {
  create: async (req, res) => {
    console.log(req.body);
    let { name, code, order } = req.body;
    let insertObj = {
      name,
      code,
      order,
    };
    try {
      let checkSameColor = await colorModel.findOne({ name });
      if (checkSameColor) {
        res.status(409).json({
          status: 0,
          message: "Color Error",
          error: {
            name: "Color Name Alredy Exist...",
          },
        });
        // res.send({
        //   status: 0,
        //   message: "Color Error",
        //   error: {
        //     name: "Color Name Alredy Exist...",
        //   },
        // });
      } else {
        let colorRes = await colorModel.insertOne(insertObj);
        let obj = {
          status: true,
          message: "Color Added",
          colorRes,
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
        message: "Color Error",
        error,
      });
    }
  },
  view: async (req, res) => {
    let data = await colorModel.find();
    let obj = {
      status: true,
      data,
      message: "Color View",
    };

    res.send(obj);
  },

  delete: async (req, res) => {
    let { id } = req.params;

    let delRes = await colorModel.deleteOne({ _id: id });

    let obj = {
      status: true,
      message: "Color Delete",
      delRes,
    };

    res.send(obj);
  },

  update: async (req, res) => {
    let { id } = req.params;
    let { name, code, order } = req.body;
    let updateObj = {
      name,
      code,
      order,
    };
  
    let updateRes = await colorModel.updateOne(
      { _id: id },
      {
        $set: updateObj,
      },
    );

    let obj = {
      status: true,
      message: "Color Update",
      updateRes,
    };

    res.send(obj);
  },
};

module.exports = colorController;

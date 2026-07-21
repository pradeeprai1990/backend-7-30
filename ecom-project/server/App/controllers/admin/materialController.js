const materialModel = require("../../models/materialModel");

let materialController = {
  create: async (req, res) => {
    let { name, order } = req.body;
    let insertObj = {
      name,
      order,
    };
    try {
      let checkSameMaterial = await materialModel.findOne({ name });
      if (checkSameMaterial) {
        res.status(200).json({
          status: 0,
          message: "material Error",
          error: {
            name: "material Name Alredy Exist...",
          },
        });
      } else {
        let materialRes = await materialModel.insertOne(insertObj);
        let obj = {
          status: true,
          message: "material Added",
          materialRes,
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
        message: "material Error",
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

    let data = await materialModel.find(filter);
    let obj = {
      status: true,
      data,
      message: "material View",
    };

    res.send(obj);
  },

  details: async (req, res) => {
    let { id } = req.params;
    let data = await materialModel.findOne({ _id: id });
    let obj = {
      status: true,
      data,
      message: "material View",
    };

    res.send(obj);
  },

  delete: async (req, res) => {
    let { id } = req.params;

    let delRes = await materialModel.deleteOne({ _id: id });

    let obj = {
      status: true,
      message: "material Delete",
      delRes,
    };

    res.send(obj);
  },

  multiDelete: async (req, res) => {
    let { ids } = req.body;

    let delRes = await materialModel.deleteMany({ _id: ids });
    let obj = {
      status: true,
      message: "material Delete",
      delRes,
    };

    res.send(obj);
  },

  changeStatus: async (req, res) => {
    let { ids } = req.body;

    for (let v of ids) {
      let oldStatusObj = await materialModel.findOne({ _id: v }).select("status");

      let { status } = oldStatusObj;

      await materialModel.updateOne(
        {
          _id: v,
        },
        {
          $set: {
            status: !status,
          },
        },
      );
    }

    let obj = {
      status: true,
      message: "material Status Updated",
    };
    res.send(obj);
  },

  update: async (req, res) => {
    let { id } = req.params;
    let { name, order } = req.body;
    let updateObj = {
      name,
      order,
    };

    let updateRes = await materialModel.updateOne(
      { _id: id },
      {
        $set: updateObj,
      },
    );

    let obj = {
      status: true,
      message: "material Update",
      updateRes,
    };

    res.send(obj);
  },
};

module.exports = materialController;

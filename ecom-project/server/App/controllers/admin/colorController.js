let colorController = {
  create: (req, res) => {
    console.log(req.body);
    
    let obj = {
      status: true,
      message: "Color Added",
    };
    res.send(obj);
  },

  view: (req, res) => {


    let obj = {
      status: true,
      message: "Color View",
    };

    res.send(obj);
  },

  delete: (req, res) => {


    let obj = {
      status: true,
      message: "Color Delete",
    };

    res.send(obj);
  },

  update: (req, res) => {
    let obj = {
      status: true,
      message: "Color Update",
    };

    res.send(obj);
  },
  
};

module.exports = colorController;

let materialController = {
  
  create: (req, res) => {

    let obj = {
      status: true,
      message: "material Added",
    };

    res.send(obj);


    
  },

  view: (req, res) => {
    let obj = {
      status: true,
      message: "material View",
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

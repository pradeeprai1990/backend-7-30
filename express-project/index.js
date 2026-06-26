let express = require("express");
require("dotenv").config(); //Use Ready

let App = express(); //Server Create

let checkToken = (req, res, next) => {
  let { token } = req.query;
  let resOBj;
  if (token == "" || token == null || token == undefined) {
    resOBj = {
      status: false,
      message: "Fill The Token",
    };
   return res.send(resOBj)
  }

  if(token!=process.env.TOKEN){
     resOBj = {
      status: false,
      message: "Fill The Correct  Token Value",
    };
     return res.send(resOBj)
  }

  next()

  // let obj={
  //     status:false,
  //     message:"Fill The Token"

  // }

  // res.send(obj)

};

App.use(express.json()); //

// App.use(checkToken); //App Level Middleware

//http://localhost:8000/news
App.get("/news", checkToken , (req, res) => {
  let obj = {
    status: true,
    message: "News Found",
    data: [
      {
        title: "News1",
        desc: "News1",
      },
      {
        title: "News2",
        desc: "News2",
      },
    ],
  };

  res.send(obj);
});

//http://localhost:8000/product
App.get("/product",checkToken, (req, res) => {
  let { title, price } = req.query;

  let obj = {
    status: true,
    message: "Product Found",
    title,
    price,
    data: [
      {
        title: "Product1",
        desc: "Product1",
      },
      {
        title: "Product2",
        desc: "Product2",
      },
    ],
  };

  res.send(obj);
});

App.get("/product/:pid", (req, res) => {
  let { pid } = req.params; // Object { id:1 }
  let obj = {
    status: true,
    message: "Product Found",
    pid,
    data: {
      title: "Product" + pid,
      desc: "Product" + pid,
    },
  };

  res.send(obj);
});

App.post("/login", (req, res) => {
  console.log(req.body); //Object

  let { username, password } = req.body;

  let obj = {
    status: true,
    message: "Login Done",
    username,
    password,
  };

  res.send(obj);
});

App.delete("/news/delete/:id", (req, res) => {
  let { id } = req.params;
  let obj = {
    status: true,
    message: "Data Deleted",
    id,
  };

  res.send(obj);
});

App.put("/news/update/:id", (req, res) => {
  let { id } = req.params;
  let obj = {
    status: true,
    message: "Data Updated",
    id,
  };

  res.send(obj);
});

App.listen(process.env.PORT, () => {
  console.log("Server Start", process.env.PORT);
});
//http://localhost:8000

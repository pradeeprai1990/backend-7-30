let express = require("express");
const adminRoutes = require("./App/routes/adminRoutes");
let cors = require("cors");
const dbConnection = require("./App/config/dbConnection");
const webRoutes = require("./App/routes/webRoute");
const adminModel = require("./App/models/adminModel");
require("dotenv").config();
let App = express();
App.use(cors());
App.use(express.json());
const bcrypt = require("bcrypt");
const saltRounds = 10;
App.use("/api/admin", adminRoutes);
//http://localhost:8000/api/admin
//Web

App.use("/api/web", webRoutes);
//http://localhost:8000/api/web

App.use("/uploads/category", express.static("uploads/category"));
App.use("/uploads/subcategory", express.static("uploads/subcategory"));
App.use("/uploads/subsubcategory", express.static("uploads/subsubcategory"));
App.use("/uploads/product", express.static("uploads/product"));
App.use("/uploads/slider", express.static("uploads/slider"));
App.listen(process.env.PORT, async () => {
  await dbConnection();
  let checkData = await adminModel.findOne(); //Top 1
  const hash = bcrypt.hashSync(process.env.ADMINPASSWORD, saltRounds);
  if (!checkData) {
    await adminModel.insertOne({
      email: process.env.ADMINEMAIL,
      password: hash,
    });
  }
  //Row One Insert
});

//http://localhost:8000

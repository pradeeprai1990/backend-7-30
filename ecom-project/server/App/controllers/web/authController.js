const { userModel } = require("../../models/userModel");
const bcrypt = require("bcrypt");
const saltRounds = 10;
let authController = {
  register: async (req, res) => {
    let { name, email, password } = req.body;
    let checkEmail = await userModel.findOne({ email });
    if (checkEmail) {
      return res.send({
        status: 0,
        msg: "Email Id Already Exist..",
      });
    } else {
      //password
      const hash = bcrypt.hashSync(password, saltRounds);
      let obj = {
        name,
        email,
        password: hash,
      };
      let userRes = await userModel.insertOne(obj);
      return res.send({
        status: 1,
        msg: "User Created",
        userRes,
      });
    }
  },
  login: async (req, res) => {
    let { email, password } = req.body; //Pradeep123
    let checkEmail = await userModel.findOne({ email });
    
    if (checkEmail) {
         let dpPassword= checkEmail.password  //hash 
         // '$2b$10$/bcwyefYh.KJOpH6TyGzOeh2jvIJdcgP9N4SIrSWOOumEDnVNIaou'
         if(bcrypt.compareSync(password, dpPassword)){
            //Login
            res.send(
                {
                    status:1,
                    data:checkEmail
                }
            )
         } 
         else{
            return res.send({
                status: 0,
                msg: "Invalid  Password..",
            });
         }

         
         
    } else {
      return res.send({
        status: 0,
        msg: "Email Id Not Found..",
      });
    }
    
  },
};

module.exports = authController;

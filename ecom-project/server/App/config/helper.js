const nodemailer = require("nodemailer");

let transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port:  587,
  secure:false,
  auth: {
    user:"pradeep.9997@gmail.com",
    pass: "hrtyxmbnjhkomlim",
  },
});

module.exports = { transporter };

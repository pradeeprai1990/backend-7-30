const { userModel } = require("../../models/userModel");
const { transporter } = require("../../config/helper");
const bcrypt = require("bcrypt");
const saltRounds = 10;

const jwt = require("jsonwebtoken");

let authController = {
  register: async (req, res) => {
    let { name, email, phone, address, password } = req.body;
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
        phone,
        address,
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
    let userData = await userModel.findOne({ email });

    if (userData) {
      let dpPassword = userData.password; //hash
      // '$2b$10$/bcwyefYh.KJOpH6TyGzOeh2jvIJdcgP9N4SIrSWOOumEDnVNIaou'
      if (bcrypt.compareSync(password, dpPassword)) {
        //Login

        let token = jwt.sign({ id: userData._id }, process.env.TOKENKEY);

        res.send({
          status: 1,
          data: userData,
          token,
        });
      } else {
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

  //After Login
  changePassword: async (req, res) => {
    let { oldPassword, newPassword, confirmPassword } = req.body;

    try {
      let token = req.headers.authorization.split(" ")[1]; //String

      let { id } = jwt.verify(token, process.env.TOKENKEY);

      let userData = await userModel.findOne({ _id: id });

      let dbPassword = userData.password;
      if (bcrypt.compareSync(oldPassword, dbPassword)) {
        if (newPassword == confirmPassword) {
          const hash = bcrypt.hashSync(newPassword, saltRounds);

          await userModel.updateOne(
            {
              _id: id,
            },
            {
              $set: {
                password: hash,
              },
            },
          );
          res.send({
            status: 1,
            message: "Password Changed",
          });
        } else {
          res.send({
            status: 0,
            message: "New Password or Confirm Password Not Matched",
          });
        }
      } else {
        res.send({
          status: 0,
          message: "Invalid Old Password",
        });
      }

      res.send("hello");
    } catch (err) {
      res.send({
        status: 0,
        message: "Please Send The Correct Token",
      });
    }

    //["Bearer","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNmExYTllMzdiZDRiNjZiNmRjMGNiMSIsImlhdCI6MTc4NTUwODkxNn0.5ylP5Q_UtQA2-qWQt66AF-kYEdZCLiWj4mbg43hPo7s"]
  },
  updateProfile: async (req, res) => {
    let { phone, address, name } = req.body;
    let token = req.headers.authorization.split(" ")[1]; //String

    let { id } = jwt.verify(token, process.env.TOKENKEY);
    let updateObj = {
      phone,
      name,
      address,
    };

    if (req.file) {
      if (req.file.filename) {
        updateObj["image"] = req.file.filename;
      }
    }
    await userModel.updateOne(
      {
        _id: id,
      },
      {
        $set: updateObj,
      },
    );
    res.send({
      status: 1,
      message: "Profile Update",
    });
  },
  forgotPassword: async (req, res) => {
    let { email } = req.body;
    let checkEmail = await userModel.findOne({ email });

    const accessToken = jwt.sign(
      { _id: checkEmail._id },
      process.env.TOKENKEY,
      { expiresIn: "15m" },
    );

    if (checkEmail) {
      const resetUrl = `${process.env.APPURL}/reset-password/${accessToken}`;
      const emailHtml = `
        <div style="margin:0;padding:32px 16px;background-color:#f4efe8;font-family:Arial,sans-serif;color:#2f241f;">
          <div style="max-width:600px;margin:0 auto;background-color:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 18px 50px rgba(62,39,27,0.12);">
            <div style="background:linear-gradient(135deg,#6f4e37,#b08968);padding:36px 32px;text-align:center;">
              <p style="margin:0 0 10px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#f7ede2;">
                Furniture Website
              </p>
              <h1 style="margin:0;font-size:30px;line-height:38px;color:#ffffff;">
                Reset your password
              </h1>
            </div>
            <div style="padding:36px 32px;">
              <p style="margin:0 0 16px;font-size:16px;line-height:26px;">
                Hi ${checkEmail.name || "there"},
              </p>
              <p style="margin:0 0 16px;font-size:15px;line-height:26px;color:#5b4638;">
                We received a request to reset your account password. Click the button below to choose a new password and get back into your account.
              </p>
              <div style="margin:32px 0;text-align:center;">
                <a href="${resetUrl}" style="display:inline-block;padding:14px 28px;background-color:#6f4e37;color:#ffffff;text-decoration:none;border-radius:999px;font-size:15px;font-weight:700;">
                  Reset Password
                </a>
              </div>
              <p style="margin:0 0 12px;font-size:14px;line-height:24px;color:#7a6658;">
                If the button does not work, copy and paste this link into your browser:
              </p>
              <p style="margin:0 0 20px;font-size:13px;line-height:22px;word-break:break-all;color:#6f4e37;">
                ${resetUrl}
              </p>
              <div style="margin-top:28px;padding-top:20px;border-top:1px solid #eadfd4;">
                <p style="margin:0 0 8px;font-size:13px;line-height:22px;color:#7a6658;">
                  If you did not request this, you can safely ignore this email.
                </p>
                <p style="margin:0;font-size:13px;line-height:22px;color:#7a6658;">
                  For your security, consider updating your password regularly.
                </p>
              </div>
            </div>
          </div>
        </div>
      `;

      const info = await transporter.sendMail({
        from: '"Furniture Website Reset Password Link" <pradeep.9997@gmail.com>', // sender address
        to: email, // list of recipients
        subject: "Reset Your Password", // subject line
        text: `Reset your password using this link: ${resetUrl}`, // plain text body
        html: emailHtml, // HTML body
      });

      res.send({
        status: 1,
        message: "Reset Password Link Send Your Email Id",
      });
      //mail
    } else {
      res.send({
        status: 0,
        message: "Email Id Not Found",
      });
    }
  },
  resetPassword: async (req, res) => {
    let { password } = req.body;
    let { token } = req.params;
    try {
      let { _id } = jwt.verify(token, process.env.TOKENKEY);
      const hash = bcrypt.hashSync(password, saltRounds);

      let updateRes = await userModel.updateOne(
        {
          _id,
        },
        {
          $set: {
            password: hash,
          },
        },
      );

      const accessToken = jwt.sign({ _id: null }, process.env.TOKENKEY, {
        expiresIn: "1m",
      });

      res.send({
        status: 1,
        message: "Reset Password",
        updateRes,
      });
    } catch (err) {
      res.send({
        status: 0,
        message: "Reset Password Link Expire",
      });
    }
    // let token = req.headers.authorization.split(" ")[1]; //String
  },
};

module.exports = authController;

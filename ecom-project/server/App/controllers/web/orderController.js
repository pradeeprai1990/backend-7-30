const jwt = require("jsonwebtoken");
const orderModels = require("../../models/orderModels");
const cartModel = require("../../models/cartModel");
const crypto = require("crypto");

const Razorpay = require("razorpay");

var instance = new Razorpay({
  key_id: "rzp_test_TNzuAyLM84t1V0",
  key_secret: "8nSc4zxFQix2uzZcDwGTvybF",
});

let orderController = {
  save: async (req, res) => {
    let token = req.headers.authorization.split(" ")[1]; //String

    let { id } = jwt.verify(token, process.env.TOKENKEY);
    let orderObj = { ...req.body };
    if (orderObj.paymentMethod == "cod") {
      orderObj["status"] = "processing";
      orderObj["userId"] = id;

      // console.log(orderObj);

      let orderRes = await orderModels.insertOne(orderObj);
      //Delete All in Cart->userId

      await cartModel.deleteMany({ userID: id });

      res.send({
        status: 1,
        msg: "Order Placed ",
        orderRes,
      });
    } else {
      //Online Payment
      orderObj["status"] = "pending";
      orderObj["paymentStatus"] = "pending";
      let orderRes = await orderModels.insertOne(orderObj);

      //Razorpay Order Create

      const options = {
        amount: orderObj.totalAmount * 100, // Mandatory: Amount in paise (₹1 = 100 paise)
        currency: "INR", // Mandatory: Currency code
        receipt: `receipt_order_${Date.now()}`, // Optional: Unique identifier for tracking
      };
      let razorPayRes = await instance.orders.create(options);

      console.log(razorPayRes);

      //Order Update in Current Order

      await orderModels.updateOne(
        {
          _id: orderRes._id,
        },
        {
          $set: {
            razorpayOrderId: razorPayRes.id,
          },
        },
      );

      res.send({
        status: 1,
        razorPayRes,
      });
    }
  },
  orderVerfiy: async (req, res) => {
    let { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;
    const text = `${razorpay_order_id}|${razorpay_payment_id}`;
    const generatedSignature = crypto
      .createHmac("sha256", "8nSc4zxFQix2uzZcDwGTvybF")
      .update(text)
      .digest("hex");

    if (generatedSignature === razorpay_signature) {
      await orderModels.updateOne(
        {
          razorpayOrderId: razorpay_order_id,
        },
        {
          $set: {
            status: "processing",
            paymentStatus: "success",
            razorpayPaymentId: razorpay_payment_id,
          },
        },
      );
      //Cart Data Delete
      let token = req.headers.authorization.split(" ")[1]; //String

      let { id } = jwt.verify(token, process.env.TOKENKEY);
      await cartModel.deleteMany({ userID: id });

      res.send({ status: 1, message: "Payment verified successfully" });
    } else {
       res.send({ status: 0, message: "Invalid payment signature" });
    }
  },
};

module.exports = { orderController };

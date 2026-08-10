let mongoose = require("mongoose");
let productSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please Fill Product Name"],
    minLength: [2, "Product Name Must Be Atleast 2 Character"],
    maxLength: [100, "Product Name Must Be Atmost 100 Character"],
  },
  parent: {
    type: mongoose.Schema.Types.ObjectId, //Men - 6a47d875d2f3d1743d081cd6
    ref: "category",
  },
  subCategory: {
    type: mongoose.Schema.Types.ObjectId, //Topwear - 6a47d875d2f3d1743d081cd6
    ref: "subcategory",
  },
  subsubCategory: {
    type: mongoose.Schema.Types.ObjectId, //T-Shirts - 6a47d875d2f3d1743d081cd6
    ref: "subsubcategory",
  },
  colors: [
    {
      type: mongoose.Schema.Types.ObjectId, //[ red-,blue ]
      ref: "color",
    },
  ],
  material: [
    {
      type: mongoose.Schema.Types.ObjectId, //[ red-,blue ]
      ref: "material",
    },
  ],
  productType: {
    type: String,
    enum: ["Featured", "New Arrivals", "On Sale"], // Enum for product types
  },
  bestSelling: {
    type: Boolean,
    default: true,
  },
  upSell: {
    type: Boolean,
    default: true,
  },
  price: {
    type: Number,
    required: [true, "Please Fill Product Price"],
  },
  salePrice: {
    type: Number,
  },
  stock: {
    type: Number,
    required: [true, "Please Fill Product Stock"],
  },
  image: String, ///Image name ->string
  backImage: String, ///Image name ->string,
  gallery: [],
  description: String,
  slug:String,
  status: {
    type: Boolean,

  },
  date: {
    type: Date,
    default: Date.now,
  },
  order: {
    type: Number,
    required: [true, "Please Fill Product Order"],
  },
});
let productModel=mongoose.model("product",productSchema)
module.exports=productModel

let mongoose=require("mongoose")
let subCategorySchema=mongoose.Schema(
    {
        name:{  //Topwear
            type:String,
            required:[true,"Please Fill subCategory Name"],
            minLength:[2,"subCategory Name Must Be Atleast 2 Character"],
            maxLength:[100,"subCategory Name Must Be Atmost 100 Character"]
        },
        parent:{
            type:mongoose.Schema.Types.ObjectId, //6a47d875d2f3d1743d081cd6
            ref:"category"
        },
       image:String, ///Image name ->string
    slug:String,
       order:{
            type:Number,
            required:[true,"Please Fill subCategory Order"],  
        },
        status:{
            type:Boolean,
            default:true
        },
        date:{
            type:Date,
            default:Date.now
        }
    }
)

let subCategoryModel=mongoose.model("subcategory",subCategorySchema)
module.exports=subCategoryModel



// // subCategoryModel.insertOne(
//     {
//         subCategoryName:"red"
//     }
// // )

// let obj={
//     name:e.target.name.value
// }
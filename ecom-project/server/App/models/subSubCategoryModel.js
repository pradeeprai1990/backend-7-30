let mongoose=require("mongoose")
let subsubCategorySchema=mongoose.Schema(
    {
        name:{  //T-Shirts
            type:String,
            required:[true,"Please Fill subSubCategory Name"],
            minLength:[2,"subSubCategory Name Must Be Atleast 2 Character"],
            maxLength:[100,"subSubCategory Name Must Be Atmost 100 Character"]
        },
        parent:{
            type:mongoose.Schema.Types.ObjectId, //6a47d875d2f3d1743d081cd6
            ref:"category"
        },
        subCategory:{
            type:mongoose.Schema.Types.ObjectId, //Topwear
            ref:"subcategory"
        },
       image:String, ///Image name ->string
           slug:String, 
       order:{
            type:Number,
            required:[true,"Please Fill subSubCategory Order"],  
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

let subSubCategoryModel=mongoose.model("subsubcategory",subsubCategorySchema)
module.exports=subSubCategoryModel



// // subCategoryModel.insertOne(
//     {
//         subCategoryName:"red"
//     }
// // )

// let obj={
//     name:e.target.name.value
// }
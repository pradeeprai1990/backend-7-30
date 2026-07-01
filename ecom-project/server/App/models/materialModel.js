let mongoose=require("mongoose")
let materialSchema=mongoose.Schema(
    {
        name:{
            type:String,
            required:[true,"Please Fill material Name"],
            minLength:[2,"material Name Must Be Atleast 2 Character"],
            maxLength:[100,"material Name Must Be Atmost 100 Character"]
        },
        
        order:{
            type:Number,
            required:[true,"Please Fill material Order"],  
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

let materialModel=mongoose.model("material",materialSchema)
module.exports=materialModel



// // materialModel.insertOne(
//     {
//         materialName:"red"
//     }
// // )

// let obj={
//     name:e.target.name.value
// }
let mongoose=require("mongoose")
let colorSchema=mongoose.Schema(
    {
        name:{
            type:String,
            
            required:[true,"Please Fill Color Name"],
            minLength:[2,"Color Name Must Be Atleast 2 Character"],
            maxLength:[100,"Color Name Must Be Atmost 100 Character"]
        },
        code:{
            type:String,
            required:[true,"Please Fill Color Code"],
            minLength:[2,"Color Code Must Be Atleast 2 Character"],
            maxLength:[100,"Color Code Must Be Atmost 100 Character"]
        },
        order:{
            type:Number,
            required:[true,"Please Fill Color Order"],  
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

let colorModel=mongoose.model("color",colorSchema)
module.exports=colorModel



// // colorModel.insertOne(
//     {
//         colorName:"red"
//     }
// // )

// let obj={
//     name:e.target.name.value
// }
let mongoose=require("mongoose")

let adminSchema=mongoose.Schema(
    {
        name:String,
        email:String,
        password:String,
        logo:String,
        companyName:String,
        officalEmail:String,
        addRess:String,
        mapUrl:String
    }
)

let adminModel= mongoose.model("admin",adminSchema)
module.exports=adminModel
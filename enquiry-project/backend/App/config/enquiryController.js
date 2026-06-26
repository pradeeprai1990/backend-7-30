const { ObjectId } = require("mongodb")
const dbConnection = require("./dbConnection")

let enquireCreate=async (req,res)=>{
    let dbName=await dbConnection()
    let enquiryCollection=await dbName.collection("enquiry")
    let insertObj=req.body //Object
//     {
//     "name":"pradeep",
//     "email":"pradeep@gmail.com",
//     "phone":4456456456,
//     "message":"Hello World"
// }
    let checkmyEmail=await enquiryCollection.findOne({email:insertObj.email}) //Object

    if(checkmyEmail){
        res.send(   )
    }
    else{
         let insertRes=await enquiryCollection.insertOne(insertObj)
         res.send({message:"Enquiry Created",status:1, data:insertRes})
    }
}

let enquireView=async (req,res)=>{
    let dbName=await dbConnection()
    let enquiryCollection=await dbName.collection("enquiry")
    let data=await enquiryCollection.find().toArray()
    res.send({message:"Enquiry View",status:1, data})
}

let enquireDelete=async (req,res)=>{
    let {id}=req.params
    let dbName=await dbConnection()
    let enquiryCollection=await dbName.collection("enquiry")
    let delRes=await enquiryCollection.deleteOne({_id:new ObjectId(id)})
     res.send({message:"Enquiry Deleted",status:1, delRes})
    
}


let enquireUpdate=async (req,res)=>{
     let {id}=req.params //6a3e90e16551685abebb0b57
     let updateObj=req.body
     let dbName=await dbConnection()
       let enquiryCollection=await dbName.collection("enquiry")
    let updateRes=await enquiryCollection.updateOne(
        {_id:new ObjectId(id)}, //Condition
        {
            $set:updateObj
        }
    )   
     res.send({message:"Enquiry Updated",status:1, updateRes})
}
module.exports={enquireCreate,enquireView,enquireDelete,enquireUpdate}
let express=require("express")
let cors=require("cors")
const dbConnection = require("./App/config/dbConnection")
const { enquireCreate, enquireView, enquireDelete, enquireUpdate } = require("./App/config/enquiryController")
require("dotenv").config()
let App=express()
App.use(cors())
App.use(express.json())


App.post('/enquiry/create',enquireCreate)

App.get('/enquiry/view',enquireView)

App.delete('/enquiry/delete/:id',enquireDelete)

App.put('/enquiry/update/:id',enquireUpdate)


App.listen(process.env.PORT,()=>{
    console.log("Server Start");
    
})

//http://localhost:8000

//Create
//View
//Delete
//Update



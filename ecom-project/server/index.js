let express=require("express")
const adminRoutes = require("./App/routes/adminRoutes")
let cors=require("cors")
require("dotenv").config()
let App=express()
App.use(cors())
App.use(express.json())

App.use("/api/admin",adminRoutes)
//http://localhost:8000/api/admin

App.listen(process.env.PORT)

//http://localhost:8000
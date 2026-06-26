
let express=require("express")
const materialController = require("../../controllers/admin/materialController")
let materialRoute=express.Router()

//http://localhost:8000/api/admin/material/create
materialRoute.post("/create",materialController.create)

//http://localhost:8000/api/admin/material/view

materialRoute.get("/view",materialController.view)
//http://localhost:8000/api/admin/material/delete
materialRoute.delete("/delete",materialController.delete)


//http://localhost:8000/api/admin/material/update

materialRoute.put("/update",materialController.update)

module.exports=materialRoute 
let {MongoClient}=require("mongodb")

let url=`mongodb://127.0.0.1:27017`

//mongodb://127.0.0.1:27017

//localhost  --> IP localhost=   127.0.0.1

let client=new MongoClient(url)

let dbConnection=async ()=>{
    await client.connect() //Connection Create + DB Create
    let db=await client.db(process.env.DBNAME)

    return db //DataBase Create Return
}

module.exports=dbConnection
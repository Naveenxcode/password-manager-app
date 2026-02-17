const express = require('express')
const {MongoClient} = require('mongodb')
const dotenv = require('dotenv')
const bodyparser = require('body-parser') 
const CORS = require('cors')

const app = express()
const PORT = 3000 
dotenv.config()
app.use(bodyparser.json())
app.use(CORS()) 


// connect to mongodb  
url = process.env.URL
const client = new MongoClient(url)
const dbName = process.env.DB_DATA
client.connect();



//API creation 
 app.get('/',async (req,res)=>{
   const db = client.db(dbName)
   const collection = db.collection('passwords')
   const findResult = await collection.find({}).toArray()
   res.json(findResult)
 })

 app.post('/',async (req,res)=>{
   const password = req.body
   const db = client.db(dbName);
   const collection = db.collection('passwords')
   const findResult = await collection.insertOne(password)
   res.send({success: true, result: findResult})

 })

 app.delete('/',async (req,res)=>{
   const password = req.body
   const db = client.db(dbName)
   const collection = db.collection('passwords')
   const findResult =await collection.deleteOne(password)
    res.send({success:true, reuslt: findResult})
 })

 app.put('/',async (req,res)=>{
      const password = req.body;
      const db = client.db(dbName);
      const collection = db.collection('passwords')
      const updatedResult = await collection.findOneAndUpdate(password)
 })
 app.listen(PORT,()=>{
    console.log(`port is running on ports ${PORT}`)
 })
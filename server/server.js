const express = require('express')
const app = express()
const mongoose = require('mongoose')
require("dotenv").config()
const cors = require('cors')

const userRouter = require('./Router/userRouter')
mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("MongoDB is connected");
}).catch(()=>{
    console.log("MongoDB connection failed");
})


app.use(express.json())
app.use(cors())
app.use('/api',userRouter)
app.listen(3000,()=>{
    console.log("Port is connected");  
})





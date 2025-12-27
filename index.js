require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get("/twiter",(req,res)=>{
  res.send("welcome to twiterr")
})
app.get("/login",(req,res)=>{
  res.send("<h1>plaease login chai aur code</h1>")
})

app.get("/chai",(req,res)=>{
  res.send("chai pilo") // send method is used to send the response to the client. It can send string, html, json, buffer, etc. It automatically sets the Content-Type header based on the type of data being sent in the
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
}) 
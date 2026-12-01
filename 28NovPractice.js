const express = require("express")
const app = express()

app.get("/", (req, res) => {
  res.send("this is main page")
  
})
app.get("/home", (req, res) => {
  res.send("hi this is home page")
})
app.get("/about", (req, res)=>{
  res.json({
    name: "ishan",
    age: 20
  })
})
app.get("/settings", (req, res)=>{
  res.send("this is settings page")
})

app.listen(8005)
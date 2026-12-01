const express = require("express")
const app = express();

// req.params

app.get("/profile/:username/:userId", (req, res) => {
  res.send(`The Username is ${req.params.username}
    and the user id is ${req.params.userId}`)
})

// req.query 

app.get("/products", (req, res) => {
  res.send(`The Product is ${req.query.product} and 
    the quantity is ${req.query.quantity}`)
})

app.listen(8000)
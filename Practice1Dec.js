
const express=require("express") 

const app=express()

// application level middleware

app.use((req, res, next)=>{
  console.log("this is application level middleware")
  next()
})

function about(req, res, next){
  console.log("this is about middleware")
  next()
}

app.get("/about", about, (req, res) => {
  res.send("this is about page")
})

app.listen(9000, ()=>{
  console.log("server running on port 9000")
})

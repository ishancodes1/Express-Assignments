const http = require('http')
const server = http.createServer((req, res) => {
  if(req.url === "/"){
    res.end("hi this is main page")
  }
  if(req.url === "/home"){
    res.end("hi this is home page")
  }
  if(req.url === "/about"){
    res.end("hi this is about page")
  }
})




server.listen(8006);
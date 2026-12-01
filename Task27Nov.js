// Question 1

// const http = require("http");
// const server = http.createServer((req, res) => {
//   console.log("Server has started!");
//   res.end("Welcome to Node.js Server")
// })

// server.listen(8000)

// Question 2

// const http = require('http')
// const server = http.createServer((req, res) => {
//   if(req.url === "/"){
//     res.end("hi this is main page")
//   }
//   if(req.url === "/home"){
//     res.end("hi this is home page")
//   }
//   if(req.url === "/about"){
//     res.end("hi this is about page")
//   }
//   if(req.url === "/contact"){
//     res.end("hi this is contact page")
//   }
//   if(req.url === "/services"){
//     res.end("hi this is our services")
//   }
// })

// server.listen(8000)

// Question 3

// const http = require("http")
// const fs = require("fs")

// const server = http.createServer((req, res) => {
//   fs.readFile("index.html", "utf-8", (err, data) => {
//     if(err){
//       console.log("failed to read file");
//       res.end("file couldn't be loaded")
//     }
//     res.end(data);
//   })
// })

// server.listen(8000)

// Question 4

// const fs = require("fs");

// const content = `Student Name: Amit, Course: Node.js, Duration: 3 Months`

// fs.writeFile("student.txt", content, "utf-8", (err) => {
//   if (err) {
//     console.log("couldn't write file");
//   }
//   console.log("file written successfully!")
// });

// Question 5

// const fs = require("fs");
// const http = require("http");

//   fs.readFile("student.txt", "utf-8", (err, data) => {
//     if(err){
//       console.log("error loading file")
//     }
//     console.log(data);
//   })

// Question 6

// const http = require('http')
// const server = http.createServer((req, res) => {
//   if(req.url === "/"){
//     res.end("hi this is Home page")
//   }
//   if(req.url === "/profile"){
//     res.end("hi this is user profile")
//   }
//   if(req.url === "/dashboard"){
//     res.end("hi this is dashboard")
//   }
// })

// server.listen(8000)

// Question 7

// const http = require("http");
// const fs = require("fs");

// const name = "ishan"
// const email = "ishan123@gmail.com"
// const phoneNumber = 7879768746

// const dataToAdd = `
// Name: ${name} Email: ${email} Phone Number: ${phoneNumber}`;

// fs.appendFile("student.txt", dataToAdd, "utf-8", (err) => {
//   if(err){
//     console.log("data couldn't be appended")
//   }
//   console.log("data appended successfully")
// })

// Question 8

// const http = require("http")
// const fs = require("fs")

// content = "hi this is ishan here"
// dataToAppend = `
// hi this is abhikesh`

// const server = http.createServer((req, res) => {
//   fs.writeFile("data.txt", content, "utf-8", (err) => {
//   if(err){
//     console.log("couldn't write file")
//     return
//   }
//   console.log("file was written successfully!")
// })

// fs.appendFile("data.txt", dataToAppend, "utf-8", (err) => {
//   if(err){
//     console.log("data couldn't be appended")
//     return
//   }
//   console.log("file was appended successfully!")
// })

// fs.readFile("data.txt", "utf-8", (err, data) => {
//   if (err){
//     console.log("file couldn't be read")
//     return
//   }
//   console.log(data)
// })

// fs.rename("data.txt", "newData.txt", (err) => {
//   if(err){
//     console.log("file couldn't be renamed");
//     return
//   }
//   console.log("file was renamed successfullly")
// })
// })

// server.listen(8000)

// Question 9

// const http = require("http");
// const fs = require("fs");
// const server = http.createServer((req, res) => {
//   if (req.url === "/home") {
//     fs.readFile("index.html", "utf-8", (err, data) => {
//       if (err) {
//         console.log("file couldn't be read");
//         res.end("file couldn't be read");
//         return;
//       }
//       res.end(data);
//     });
//   } else if (req.url === "/students") {
//     const content = `student: karan, age: 23`;
//     fs.appendFile("index.html", content, "utf-8", (err) => {
//       if (err) {
//         console.log("file couldn't be appended");
//         res.end(`hi this is students page, but file couldn't be appended`);
//       }
//       console.log("file was appended");
//       res.end(`hi this is students page, file was appended succesfully`);
//     });
//   } else if (req.url === "/about") {
//     res.end("hi this is about page");
//   } else {
//     res.end("404 page not found");
//   }
// });

// server.listen(8000);

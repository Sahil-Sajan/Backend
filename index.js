// server start

const express = require("express")
const app = express()

app.listen(3000, () => {
    console.log("successfully connected")
})

// routing 

app.get("/", (req, res) => {
    res.send("<h1>Successfully connected</h1>")
})

app.get("/about", (req, res) => {
    res.send("welcome to about page")
})

// nested route

app.get("/about/user", (req, res) => {
    res.send("welcome to about user page")
})

// route parameter 

app.get("/about/:id", (req, res) => {
    res.send(req.params)
})

app.get("/user/:userid/book/:bookid", (req, res) => {
    res.send(req.params)
})
const express = require("express")
const path = require("path")
const urlRoute = require("./routes/url.route")
const staticRoute = require("./routes/static.route")

const app = express();

// Static Files middleware
app.use(express.static(path.join(__dirname, '../public'))); // Join current dir (src) with ../public to reach the root public folder
app.set("view engine","ejs") // Set EJS as the view engine
app.set("views", path.join(__dirname, "views")); // This tells Express to look for views in the same folder as app.js
 
//Middleware
app.use(express.json())
app.use(express.urlencoded({extended:false})) // middleware to support form data

// Routes
app.use("/url" , urlRoute) // API routes
app.use("/",staticRoute)  // SSR view routes

module.exports = app;
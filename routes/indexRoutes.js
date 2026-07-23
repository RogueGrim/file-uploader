const express = require("express");
const indexController = require("../controllers/indexController.js");

const indexRouter = express();

indexRouter.get("/", indexController.index); //route to render the index page
indexRouter.get("/login", indexController.login); //route to the render the login page
indexRouter.post("/login", indexController.authenticateUser); // route executes the authentication logic'
indexRouter.use("/logout", indexController.logout); //route for logout
indexRouter.get("/register", indexController.register); //route to render the registration page
indexRouter.post("/registration", indexController.newUser); //route to post registration data

module.exports = indexRouter;

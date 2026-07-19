const express = require("express");
const indexController = require("../controllers/indexController.js");

const indexRouter = express();

indexRouter.get("/", indexController.index);
indexRouter.get("/login", indexController.login);
indexRouter.post("/login", indexController.authenticateUser);

module.exports = indexRouter;

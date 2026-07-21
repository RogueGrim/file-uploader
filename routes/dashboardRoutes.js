const express = require("express");
const dashController = require("../controllers/dashboardController");

const dashRouter = express();

dashRouter.get("/", dashController.dashboard);

module.exports = dashRouter;

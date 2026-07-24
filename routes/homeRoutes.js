const express = require("express");
const fileController = require("../controllers/fileController");

const homeRouter = express();

homeRouter.get("/", fileController.renderFiles);
homeRouter.post("/addfolder", fileController.createFolder);

module.exports = homeRouter;

const express = require("express");
const fileController = require("../controllers/fileController");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

const homeRouter = express();

homeRouter.get("/", fileController.renderFiles);
homeRouter.post("/addfolder", fileController.createFolder);
//has multer middleware for uploading files
homeRouter.post("/upload", upload.single("file"), fileController.uploadFile);
homeRouter.post("/folder/:id/upload", upload.single("file"), fileController.uploadFileToFolder);
homeRouter.get("/folder/:id", fileController.openFolder);
homeRouter.get("/file/:id", fileController.openFile);
homeRouter.post("/file/deleteFile/:id", fileController.deleteFile);
homeRouter.post("/folder/delete/:id", fileController.deleteFolderWithFiles);
homeRouter.post("/folder/updateFolder/:id", fileController.updateFolder);
homeRouter.post("/file/updateFile/:id", fileController.updateFile);

module.exports = homeRouter;

const db = require("../db/queries/userQueries");
const fileDb = require("../db/queries/fileQueries");

async function renderFiles(req, res) {
    let profile = null;
    let data = null;
    if (req.user) {
        profile = await db.getProfile(req.user.id);
        data = await fileDb.getAllFiles(req.user.id);
    }
    console.log(data);
    res.render("fileHome", { profile: profile, files: data[0].files, folders: data[0].folders });
}

async function createFolder(req, res) {
    const data = {
        id: req.user.id,
        folder_name: req.body.folder_name,
    };
    try {
        await fileDb.createFolder(data);
    } catch (err) {
        console.log("Unable to create Folder", err);
        res.status(500).redirect("/dashboard");
    }
}

async function uploadFile(req, res) {
    console.log(req.file, req.body);
    res.redirect("/myfiles");
}
module.exports = {
    createFolder,
    renderFiles,
    uploadFile,
};

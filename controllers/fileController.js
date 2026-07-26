const db = require("../db/queries/userQueries");
const fileDb = require("../db/queries/fileQueries");

async function renderFiles(req, res) {
    let profile = null;
    let data = null;
    if (req.user) {
        profile = await db.getProfile(req.user.id);
        data = await fileDb.getAllFiles(req.user.id);
    }
    res.render("fileHome", { user: req.user, profile: profile, files: data[0].files, folders: data[0].folders });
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

async function openFolder(req, res) {
    const id = parseInt(req.params.id);
    if (req.user) {
        const data = await fileDb.getFolderFiles(id);
        res.render("openFolder", { data: data, user: req.user });
    }
}

async function openFile(req, res) {
    const id = parseInt(req.params.id);
    if (req.user) {
        const data = await fileDb.getFileDetails(id);
        console.log(data);
        res.render("fileDetails", { file: data, user: req.user });
    }
}
module.exports = {
    createFolder,
    renderFiles,
    uploadFile,
    openFolder,
    openFile,
};

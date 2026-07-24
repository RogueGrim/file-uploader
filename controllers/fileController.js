const db = require("../db/queries/userQueries");
const fileDb = require("../db/queries/fileQueries");

async function renderFiles(req, res) {
    let profile = null;
    if (req.user) {
        profile = await db.getProfile(req.user.id);
    }
    res.render("fileHome", { profile: profile });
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

module.exports = {
    createFolder,
    renderFiles,
};

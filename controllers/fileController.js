const db = require("../db/queries/userQueries");
const fileDb = require("../db/queries/fileQueries");
const supabase = require("../lib/supabase");

//function to fetch all files
async function renderFiles(req, res) {
    let data = null;
    if (req.user) {
        data = await fileDb.getAllFiles(req.user.id);
    }
    res.render("fileHome", { user: req.user, data: data });
}
//crud function to create a folder
async function createFolder(req, res) {
    const data = {
        id: req.user.id,
        folder_name: req.body.folder_name,
    };
    try {
        await fileDb.createFolder(data);
        res.redirect("/myfiles");
    } catch (err) {
        console.log("Unable to create Folder", err);
        res.status(500).redirect("/dashboard");
    }
}

//upload file using multer middleware
async function uploadFile(req, res) {
    const userId = req.user.id;
    const fileData = {
        userId: userId,
        name: req.file.originalname,
        type: req.file.mimetype,
        encoding: req.file.encoding,
        size: req.file.size,
        url: `user-${userId}/${req.file.originalname}`,
    };
    try {
        //uploads the file to supabase storage
        const { data, error } = await supabase.storage.from("Files").upload(fileData.url, req.file.buffer);
        await fileDb.createFile(fileData);
    } catch (error) {
        console.log("Upload Error:", error);
        try {
            //if db metadata creation fails this removes the uploaded file
            await supabase.storage.from("Files").remove(fileData.url);
        } catch (err) {
            console.log("Unable to Delete Failed Upload");
        }
        res.redirect("/myfiles");
    }
    res.redirect("/myfiles");
}

//upload file to a folder
async function uploadFileToFolder(req, res) {
    const folderId = parseInt(req.params.id);
    const userId = req.user.id;
    const fileData = {
        userId: userId,
        folderId: folderId,
        name: req.file.originalname,
        type: req.file.mimetype,
        encoding: req.file.encoding,
        size: req.file.size,
        url: `user-${userId}/${folderId}/${req.file.originalname}`,
    };
    try {
        //uploads the file to supabase storage
        const { data, error } = await supabase.storage.from("Files").upload(fileData.url, req.file.buffer);
        await fileDb.createFile(fileData);
    } catch (error) {
        console.log("Upload Error:", error);
        try {
            //if db metadata creation fails this removes the uploaded file
            await supabase.storage.from("Files").remove(fileData.url);
        } catch (err) {
            console.log("Unable to Delete Failed Upload");
        }
        res.redirect(`/myfiles/folder/${folderId}`);
    }
    res.redirect(`/myfiles/folder/${folderId}`);
}

//render the folders files
async function openFolder(req, res) {
    const id = parseInt(req.params.id);
    if (req.user) {
        const data = await fileDb.getFolderFiles(id);
        res.render("openFolder", { data: data, user: req.user });
    }
}

//render the files details
async function openFile(req, res) {
    const id = parseInt(req.params.id);
    if (req.user) {
        const data = await fileDb.getFileDetails(id);
        res.render("fileDetails", { file: data, user: req.user });
    }
}

//delete file using file Id
async function deleteFile(req, res) {
    const id = parseInt(req.params.id);
    const file = await fileDb.getFileDetails(id);
    try {
        if (req.user.id == file.userId) {
            await fileDb.deletefile(id);
            await supabase.storage.from("Files").remove(file.url);
            res.redirect("/myfiles");
        } else {
            res.status(403).redirect("/myfiles");
        }
    } catch (err) {
        await fileDb.createFile(file);
        console.log(err);
        throw err;
        res.status(500).redirect("/myfiles");
    }
}

//delete folder with all files using folder Id
async function deleteFolderWithFiles(req, res) {
    const id = parseInt(req.params.id);
    try {
        const folder = await fileDb.getFolderFiles(id);
        if (req.user.id == folder.userId) {
            //to get all files in a folder
            const { data: files, error } = await supabase.storage
                .from("Files")
                .list(`user-${req.user.id}/${folder.id}`);
            if (error) throw error;
            const paths = files.map(file => `${folder.id}/${file.name}`);
            //generate path to each file in the folder
            if (paths.length > 0) {
                const { error } = await await supabase.storage.from("Files").remove(paths);
            }
            await fileDb.deleteFolderWithFiles(id);
            res.redirect("/myfiles");
        } else {
            throw new Error("unable to delete folder");
        }
    } catch (err) {
        console.log(err);
        res.status(403).redirect("/myfiles");
    }
}

async function updateFolder(req, res) {
    const data = {
        id: parseInt(req.params.id),
        name: req.body.name,
    };
    try {
        const folder = await fileDb.getFolderFiles(data.id);
        if (req.user.id == folder.userId) {
            await fileDb.updateFolderName(data);
            res.redirect("/myfiles");
        } else {
            throw new Error("could not rename folder");
        }
    } catch (err) {
        console.log(err);
        res.status(403).redirect("/myfiles");
    }
}

async function updateFile(req, res) {
    const data = {
        id: parseInt(req.params.id),
        name: req.body.name,
    };
    try {
        const file = await fileDb.getFileDetails(data.id);
        //path if file has folder or not
        const path = file.folderId
            ? `user-${req.user.id}/${file.folderId}/${file.name}`
            : `user-${req.user.id}/${file.folderId}/${file.name}`;
        //path to rename the file
        const renamedPath = file.folderId
            ? `user-${req.user.id}/${file.folderId}/${data.name}`
            : `user-${req.user.id}/${file.folderId}/${data.name}`;
        if (req.user.id == file.userId) {
            await supabase.storage.from("Files").move(path, renamedPath);
            await fileDb.updateFileName(data);
            res.redirect("/myfiles");
        } else {
            throw new Error("could not rename file");
        }
    } catch (err) {
        console.log(err);
        res.status(403).redirect("/myfiles");
    }
}
module.exports = {
    createFolder,
    renderFiles,
    uploadFile,
    uploadFileToFolder,
    openFolder,
    openFile,
    deleteFile,
    deleteFolderWithFiles,
    updateFolder,
    updateFile,
};

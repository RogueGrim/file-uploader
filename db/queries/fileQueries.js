const prisma = require("../../lib/prisma");

//query to create a folder
async function createFolder(data) {
    await prisma.folder.create({
        data: {
            name: data.folder_name,
            userId: data.id,
        },
        include: {
            files: true,
        },
    });
}
//query to create a new file
async function createFile(data) {
    await prisma.file.create({
        data: {
            userId: data.userId,
            name: data.name,
            size: data.size,
            type: data.type,
            encoding: data.encoding,
            url: data.url,
            folderId: data.folderId,
        },
    });
}

//query to delete folder by using folder Id
async function deleteFolder(id) {
    await prisma.folder.delete({
        where: {
            folderId: id,
        },
    });
}

//query to delete file by using file Id
async function deletefile(id) {
    await prisma.file.delete({
        where: {
            id: id,
        },
    });
}

//query to delete all files and folder by using folder Id
async function deleteFolderWithFiles(id) {
    await prisma.$transaction(async tx => {
        await tx.file.deleteMany({
            where: {
                folderId: id,
            },
        });

        await tx.folder.delete({
            where: {
                id: id,
            },
        });
    });
}

//query to get all files related to user by Id
async function getAllFiles(id) {
    const allFiles = await prisma.user.findMany({
        where: { id: id },
        include: {
            files: {
                where: {
                    folderId: null,
                },
            },
            folders: true,
        },
    });
    return allFiles;
}

//query to get file details by file Id
async function getFileDetails(id) {
    const file = await prisma.file.findUnique({
        where: {
            id: id,
        },
    });
    return file;
}

//query to get all files from folder by folder Id
async function getFolderFiles(id) {
    const files = await prisma.folder.findUnique({
        where: { id: id },
        include: {
            files: true,
        },
    });
    return files;
}

//query to update folder name by using folder Id
async function updateFolderName(data) {
    await prisma.folder.update({
        where: { id: data.id },
        data: { name: data.name },
    });
}

//query to update file name by using file Id
async function updateFileName(data) {
    await prisma.file.update({
        where: { id: data.id },
        data: {
            name: data.name,
        },
    });
}

module.exports = {
    createFolder,
    createFile,
    deleteFolder,
    deletefile,
    deleteFolderWithFiles,
    getAllFiles,
    getFileDetails,
    getFolderFiles,
    updateFolderName,
    updateFileName,
};

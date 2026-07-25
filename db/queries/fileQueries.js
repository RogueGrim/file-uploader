const prisma = require("../../lib/prisma");

//query to create a folder
async function createFolder(data) {
    await prisma.folder.create({
        data: {
            name: data.folder_name,
            profileId: data.id,
        },
        include: {
            files: true,
        },
    });
}

//query to delete folder by using folder Id
async function deleteFolder(data) {
    await prisma.folder.delete({
        where: {
            folderId: data.id,
        },
    });
}

//query to delete file by using file Id
async function deletefile(data) {
    await prisma.files.delete({
        where: {
            id: data.id,
        },
    });
}

//query to delete all files by using folder Id
async function deleteAllFilesFromFromFolder(data) {
    await prisma.files.deleteMany({
        where: {
            folderId: data.id,
        },
    });
}

async function getAllFiles(id) {
    const allFiles = await prisma.user.findMany({
        where: { id: id },
        include: {
            files: {
                where: {
                    folderId: null,
                },
            },
            folders: {
                include: {
                    files: true,
                },
            },
        },
    });
    return allFiles;
}

module.exports = {
    createFolder,
    deleteFolder,
    deletefile,
    deleteAllFilesFromFromFolder,
    getAllFiles,
};

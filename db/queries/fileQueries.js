const prisma = require("../../lib/prisma");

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

module.exports = {
    createFolder,
};

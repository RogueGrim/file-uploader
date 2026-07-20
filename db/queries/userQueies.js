const { prisma } = require("../../lib/prisma");
const { Role } = require("../../generated/prisma");

async function createUser(data) {
    await prisma.user.create({
        data: {
            username: data.username,
            password: data.password,
            role: Role.USER,
            profile: {
                create: {
                    first_name: data.first_name,
                    last_name: data.last_name,
                    email: data.email,
                },
            },
        },
        include: {
            profile: {
                include: {
                    files: true,
                },
            },
        },
    });
}

module.exports = {
    createUser,
};

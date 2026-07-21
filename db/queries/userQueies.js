const prisma = require("../../lib/prisma");
const { Role } = require("../../generated/prisma");
const bcrypt = require("bcryptjs");

async function createUser(data) {
    const hashedPass = await bcrypt.hash(data.password, 10);

    await prisma.user.create({
        data: {
            username: data.username,
            password: hashedPass,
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

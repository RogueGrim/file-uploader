const prisma = require("../../lib/prisma");
const { Role } = require("../../generated/prisma");
const bcrypt = require("bcryptjs");

//functtion to create a new user in the db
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

//function to get profile by id
async function getProfile(id) {
    const profile = await prisma.profile.findUnique({
        where: { userId: id },
    });
    return profile;
}

module.exports = {
    createUser,
    getProfile,
};

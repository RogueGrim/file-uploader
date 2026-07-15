const { prisma } = require("../lib/prisma.js");
const { Role } = require("../generated/prisma");

async function main() {
    const user = await prisma.user.create({
        data: {
            username: "admin",
            password: "admin@123",
            role: Role.ADMIN,
            profile: {
                create: {
                    first_name: "admin",
                    last_name: "the administrator",
                    email: "admin@123.com",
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
main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async e => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });

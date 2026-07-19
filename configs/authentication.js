const passport = require("passport");
const session = require("express-session");
const LocalStrategy = require("passport-local").Strategy;
const { prisma } = require("../lib/prisma");

passport.use(
    new LocalStrategy(async (username, password, done) => {
        try {
            const user = await prisma.user.findUnique({
                where: { username: username },
            });

            if (!user) {
                return done(null, false, { message: "User Not Found!" });
            }

            if (user.password !== password) {
                return done(null, false, { message: "Incorrect Pasword!" });
            }

            return done(null, user);
        } catch (err) {
            return done(err);
        }
    }),
);

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: id },
        });
        return done(null, user);
    } catch (err) {
        return done(err);
    }
});

module.exports = { passport };

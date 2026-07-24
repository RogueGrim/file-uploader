const express = require("express");
const path = require("node:path");
const indexRouter = require("./routes/indexRoutes.js");
const dashRouter = require("./routes/dashboardRoutes.js");
const homeRouter = require("./routes/homeRoutes.js");
const passport = require("passport");
const session = require("express-session");
const { PrismaSessionStore } = require("@quixo3/prisma-session-store");
const prisma = require("./lib/prisma");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(
    session({
        //express session to store cookies
        cookie: {
            maxAge: 24 * 60 * 60 * 1000,
        },
        secret: "cats",
        resave: false,
        saveUninitialized: false,
        store: new PrismaSessionStore(prisma, {
            //uses db instead of ram to store sessions
            checkPeriod: 2 * 60 * 1000,
            dbRecordIdIsSessionId: true,
            dbRecordIdFunction: undefined,
        }),
    }),
);
app.use(passport.session());
app.use(express.urlencoded({ extended: false }));

const PORT = 3000;

app.use("/", indexRouter);
app.use("/dashboard", dashRouter);
app.use("/myfiles", homeRouter);

app.listen(PORT, () => {
    console.log(`App listening on Port: ${PORT}`);
});

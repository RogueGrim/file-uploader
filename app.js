const express = require("express");
const path = require("node:path");
const indexRouter = require("./routes/indexRoutes.js");
const passport = require("passport");
const session = require("express-session");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(session({ secret: "cats", resave: false, saveUninitialized: false }));
app.use(passport.session());
app.use(express.urlencoded({ extended: false }));

const PORT = 3000;

app.use("/", indexRouter);

app.listen(PORT, () => {
    console.log(`App listening on Port: ${PORT}`);
});

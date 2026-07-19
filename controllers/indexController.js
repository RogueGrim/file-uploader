const { passport } = require("../configs/authentication");

function index(req, res) {
    res.render("index");
}

function login(req, res) {
    res.render("login", { errors: req.session.messages });
}

async function authenticateUser(req, res) {
    passport.authenticate("local", {
        successRedirect: "/",
        failureRedirect: "/login",
        failureMessage: true,
    })(req, res);
}
module.exports = {
    index,
    login,
    authenticateUser,
};

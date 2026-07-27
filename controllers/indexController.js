const passport = require("../configs/authentication");
const db = require("../db/queries/userQueries");

//renders the index page
function index(req, res) {
    res.render("index");
}

//renders the login page
function login(req, res) {
    res.render("login", { errors: req.session.messages }); //displays the errors from the authication middleware;
}

//renders the resitration page
function register(req, res) {
    res.render("registration");
}

//handle registration data
async function newUser(req, res, next) {
    const data = req.body;
    try {
        await db.createUser(data);
        res.redirect("/login");
    } catch (err) {
        console.log(err);
        res.status(500);
    }
}
//used for passport authentication
async function authenticateUser(req, res, next) {
    passport.authenticate("local", {
        successRedirect: "/dashboard",
        failureRedirect: "/login",
        failureMessage: true,
    })(req, res, next);
}

//used to logout the user
function logout(req, res, next) {
    req.logout(err => {
        if (err) {
            return next(err);
        }
        res.redirect("/");
    });
}

module.exports = {
    index,
    login,
    logout,
    register,
    newUser,
    authenticateUser,
};

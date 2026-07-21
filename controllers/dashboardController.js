const dashboardController = require("../controllers/dashboardController");

function dashboard(req, res) {
    res.render("dashboard", { user: req.user });
}

module.exports = {
    dashboard,
};

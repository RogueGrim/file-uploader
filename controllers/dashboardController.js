const dashboardController = require("../controllers/dashboardController");
const db = require("../db/queries/userQueries");

//renders the dashboard
async function dashboard(req, res) {
    let profile = null;
    if (req.user) {
        profile = await db.getProfile(req.user.id);
    }
    res.render("dashboard", { profile: profile });
}

module.exports = {
    dashboard,
};

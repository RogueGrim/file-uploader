require("dotenv").config();
const express = require("express");
const path = require("node:path");
const indexRouter = require("./routes/indexRoutes.js");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const PORT = 3000;

app.use("/", indexRouter);

app.listen(PORT, () => {
    console.log(`App listening on Port: ${PORT}`);
});

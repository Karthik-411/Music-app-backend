const express = require("express");
const cookieParser = require("cookie-parser");
const authRoute = require("./routes/auth.route");
const musicRoute = require("./routes/mucsic.route");
const app = express();
app.use(cookieParser());
app.use(express.json());

app.use("/auth/route", authRoute);
app.use("/music/route", musicRoute);

module.exports = app;

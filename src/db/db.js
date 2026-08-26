const mongoose = require("mongoose");
require("dotenv").config();

async function connectDB(params) {
  try {
    await mongoose.connect(process.env.MONGOO_CONNECT);
    console.log("Data base is connercted with the server");
  } catch (err) {
    console.log("error is DataBase connection :", err);
  }
}

module.exports = connectDB;

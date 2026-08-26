const userModel = require("../models/model");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const cookieParser = require("cookie-parser");
const bcrypt = require("bcryptjs");

async function registerUser(req, res) {
  const { userName, email, password, role = "user" } = req.body;

  const isuserAlreadyExists = await userModel.findOne({
    $or: [{ userName }, { email }],
  });
  if (isuserAlreadyExists) {
    return res.status(409).json({
      message: "user name or email already exists",
    });
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    userName,
    email,
    password: hash,
    role,
  });

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "user Register sucessfully",
    id: user._id,
    userName: user.userName,
    email: user.email,

    role: user.role,
  });
}

async function loginUser(req, res) {
  const { userName, email, password } = req.body;

  const user = await userModel.findOne({
    $or: [{ userName }, { email }],
  });

  if (!user) {
    return res.status(401).json({
      message: "user not found",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(409).json({
      message: "invalid password",
    });
  }
  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "user login sucessfully",
    user: {
      userName: user.userName,
      id: user._id,
      email: user.email,
      role: user.role,
    },
  });
}

// logout user
async function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(200).json({
    message: "user loged-Out",
  });
}

module.exports = { registerUser, loginUser, logoutUser };

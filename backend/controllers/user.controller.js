import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

import Users from "../models/User.model.js";

export const getUser = async (req, res) => {
  try {
    const user = await Users.find();
    res.json({ user });
  } catch (error) {
    console.log("Error to fetch user", error);
    res.json({ message: "Error to fetch user" });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, username, password } = req.body;
    const userExists = await Users.findOne({ username });

    if (userExists) {
      return res.status(400).json({ message: "User is already exists!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new Users({
      name,
      username,
      password: hashedPassword,
    });

    await newUser.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.log("Error to create user", error);
    res.status(500).json({ message: "Error to create user" });
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await Users.findOne({ username });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });

    const refreshToken = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET, // Use a different secret!
      { expiresIn: "7d" }, // Long lived
    );

    res.status(200).json({ message: "Login successfully", token: accessToken, refreshToken });

  } catch (error) {
    res.status(500).json({
      error: "Faild to login",
    });
  }
};

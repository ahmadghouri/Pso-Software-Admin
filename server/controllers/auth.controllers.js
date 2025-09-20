import { User } from "../models/auth.models.js";
import bcrypt from "bcryptjs";
import { genToken } from "../utils/genToken.js";
import JWT from "jsonwebtoken";
export const register = async (req, res) => {
  const { name, email, phone, password, role } = req.body;
  try {
    const existphoe = await User.findOne({ phone });
    if (existphoe) {
      return res.status(400).json({ message: "Phone already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      phone,
      password: hashPassword,
      role: role || "customer",
    });

    return res.status(200).json(user);
  } catch (error) {
    console.log(error);
  }
};

export const login = async (req, res) => {
  const { phoneOrEmail, password } = req.body;

  try {
    const isEmail = phoneOrEmail.includes("@");

    const user = await User.findOne(
      isEmail
        ? { email: new RegExp(`^${phoneOrEmail}$`, "i") }
        : { phone: phoneOrEmail }
    );

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ message: "Phone/email or password not match" });
    }

    const token = JWT.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .status(200)
      .json({
        _id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        role: user.role,
      });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndUpdate(id, req.body, {
      new: true,
    }).select("-password");
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to update user" });
  }
};

export const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { userStatus } = req.body;
    const user = await User.findByIdAndUpdate(
      id,
      { userStatus },
      { new: true }
    ).select("-password");
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to update user status" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user" });
  }
};

export const profileGet = async (req, res) => {
  try {
    const profile = await User.findById({ _id: req.userId }).select(
      "-password"
    );
    return res.status(200).json(profile);
  } catch (error) {
    console.log(error);
  }
};
export const profileUpdate = async (req, res) => {
  const userId = req.userId;
  const { phone, shopName, shopAddress } = req.body;
  try {
    const update = await User.findByIdAndUpdate(
      userId,
      { phone, shopName, shopAddress },
      { new: true }
    )
      .select("-password")
      .select("-role");
    res.status(200).json(update);
  } catch (error) {
    console.log(error);
  }
};

export const logOut = (req, res) => {
  res.clearCookie("token", {
    httpOnly: false,
    secure: false,
    sameSite: "lax",
  });
  res.status(200).json({ message: "Logout successful" });
};

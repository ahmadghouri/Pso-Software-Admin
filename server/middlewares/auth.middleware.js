import JWT from "jsonwebtoken";
import { User } from "../models/auth.models.js";

export const protect = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.json({ message: "Not logging" });
  }
  try {
    const decode = JWT.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decode.id).select("-password");
    req.userId = decode.id;
    next();
  } catch (error) {
    console.log(error);
  }
};

export const isAdmin = async (req, res, next) => {
  const user = await User.findById(req.userId).select("-password");
  console.log(user);

  if (user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
};

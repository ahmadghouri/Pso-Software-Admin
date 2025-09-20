import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: Number,
    required: true,
    unique: true,
  },
  shopName: {
    type: String,
    default: "",
  },
  shopAddress: {
    type: String,
    default: "",
  },
  userStatus: {
    type: String,
    enum: ["online", "offline"],
    default: "online",
  },
  role: {
    type: String,
    enum: ["admin", "customer"],
    default: "customer",
  },
  password: {
    type: String,
    required: true,
  },
});

export const User = mongoose.model("User", UserSchema);

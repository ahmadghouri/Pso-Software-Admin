import express from "express";
import {
  login,
  logOut,
  profileGet,
  register,
  profileUpdate,
  getAllUsers,
  updateUser,
  updateUserStatus,
  deleteUser,
} from "../controllers/auth.controllers.js";
import { isAdmin, protect } from "../middlewares/auth.middleware.js";

const routes = express.Router();

routes.post("/register", protect, isAdmin, register);
routes.post("/login", login);
routes.get("/logout", protect, logOut);
routes.get("/profile", protect, profileGet);
routes.put("/update", protect, profileUpdate);

routes.get("/users", protect, isAdmin, getAllUsers);
routes.put("/users/:id", protect, isAdmin, updateUser);
routes.put("/users/:id/status", protect, isAdmin, updateUserStatus);
routes.delete("/users/:id", protect, isAdmin, deleteUser);

export default routes;

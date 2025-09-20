import express from "express";
import dotenv from "dotenv";
import routes from "./routes/auth.js";
import { connectDb } from "./confs/db.js";
import cookieParser from "cookie-parser";
import routesProduct from "./routes/product.js";
import orderRoutes from "./routes/order.js";
import core from "cors";
dotenv.config();
const app = express();
connectDb();

app.use(
  core({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use("/api/v1/auth", routes);
app.use("/api/v2/product", routesProduct);
app.use("/api/v3/order", orderRoutes);

const PORT = process.env.PORT || 8001;
app.listen(PORT, () => {
  console.log(`Server Running ${PORT}`);
});

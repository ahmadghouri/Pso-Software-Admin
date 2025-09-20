import { User } from "../models/auth.models.js";
import { Product } from "../models/Product.models.js";

export const createProduct = async (req, res) => {
  const { name, category, purchasePrice, sellingPrice, Image, stock, barcode } =
    req.body;
  const findProductBarcode = await Product.findOne({ barcode });
  if (findProductBarcode) {
    return res
      .status(400)
      .json({ message: "Product with this barcode already exists" });
  }
  const user = await User.findOne({ _id: req.userId });

  if (user.userStatus === "offline") {
    return res.status(400).json({ message: "User is offline" });
  }

  try {
    const product = await Product.create({
      name,
      category,
      Image,
      purchasePrice,
      sellingPrice,
      stock,
      barcode,
      userId: req.userId,
      createdBy: req.userId,
    });
    return res.status(200).json(product);
  } catch (error) {
    console.log(error);
  }
};

export const getAllProduct = async (req, res) => {
  try {
    const product = await Product.find({ userId: req.userId }).sort({
      createdAt: -1,
    });

    const user = await User.findOne({ _id: req.userId });
    console.log(user);

    if (user.userStatus === "offline") {
      return res.status(400).json({ message: "User is offline" });
    }
    return res.status(200).json(product);
  } catch (error) {
    console.log(error);
  }
};
export const getProductByID = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(400).json({ message: "Product not Found" });
    const user = await User.findOne({ _id: req.userId });
    console.log(user);

    if (user.userStatus === "offline") {
      return res.status(400).json({ message: "User is offline" });
    }

    return res.status(200).json(product);
  } catch (error) {
    console.log(error);
  }
};

export const getUpdateProduct = async (req, res) => {
  const updateProduct = req.body;
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id },
      updateProduct,
      { new: true }
    );
    if (!product) return res.status(400).json({ message: "Product not Found" });
    return res.status(200).json(product);
  } catch (error) {
    console.log(error);
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete({ _id: req.params.id });
    if (!product) return res.status(400).json({ message: "Product not Found" });

    const user = await User.findOne({ _id: req.userId });
    if (user.userStatus === "offline") {
      return res.status(400).json({ message: "User is offline" });
    }
    return res.status(200).json(product);
  } catch (error) {
    console.log(error);
  }
};

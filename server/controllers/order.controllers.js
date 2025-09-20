import { User } from "../models/auth.models.js";
import { order } from "../models/order.models.js";
import { Product } from "../models/Product.models.js";

export const createOrder = async (req, res) => {
  const updatedProducts = [];

  try {
    const { products, totalAmount, paymentType, customerName } = req.body;

    for (const item of products) {
      const product = await Product.findById(item.productId);

      if (!product)
        return res.status(404).json({ message: "Product not found" });
      if (product.stock < item.quantity) {
        return res
          .status(404)
          .json({ message: `Not enough stock for ${product.name}` });
      }
      product.stock -= item.quantity;

      await product.save();

      updatedProducts.push({
        productId: item.productId,
        name: product.name,
        quantity: item.quantity,
        sellingPrice: product.sellingPrice, // ✅ This is important
      });
    }

    // Save Order

    const newOrder = await order.create({
      userId: req.userId,
      products: updatedProducts,
      totalAmount,
      paymentType,
      customerName,
      createdBy: req.userId,
    });
    const user = await User.findOne({ _id: req.userId });

    if (user.userStatus === "offline") {
      return res.status(400).json({ message: "User is offline" });
    }
    return res.status(200).json(newOrder);
  } catch (error) {
    console.log(error);
  }
};

export const getAllOrder = async (req, res) => {
  try {
    const getorder = await order
      .find({ userId: req.userId })
      .populate("createdBy", "name role")
      .sort({ createdAt: -1 });

    const user = await User.findOne({ _id: req.userId });

    if (user.userStatus === "offline") {
      return res.status(400).json({ message: "User is offline" });
    }

    res.status(200).json(getorder);
  } catch (error) {
    console.log(error);
  }
};

export const getSingleOrder = async (req, res) => {
  try {
    const singlrOrder = await order
      .findById({ _id: req.params.id })
      .populate("userId", "phone shopName shopAddress");

    return res.status(200).json(singlrOrder);
  } catch (error) {
    console.log(error);
  }
};

export const getDailySalesChart = async (req, res) => {
  try {
    const { from, to } = req.query;
    const userId = req.user._id; // 👈 Logged-in user ID

    const start = new Date(from);
    const end = new Date(to);
    end.setHours(23, 59, 59, 999);

    const result = await order.aggregate([
      {
        $match: {
          userId: userId, // 👈 Filter by logged-in user
          createdAt: { $gte: start, $lte: end },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
          },
          totalSales: { $sum: "$totalAmount" },
          totalOrders: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    const data = result.map((item) => ({
      date: item._id,
      sales: item.totalSales,
      orders: item.totalOrders,
    }));
    const user = await User.findOne({ _id: req.userId });

    if (user.userStatus === "offline") {
      return res.status(400).json({ message: "User is offline" });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Chart data failed", error });
  }
};

import React, { useState } from "react";
import { Plus, Minus, Trash2, FileText } from "lucide-react";
import axiosInstance from "../../utils/axiosInstance";
import { useNavigate } from "react-router-dom";

const Cart = ({ cartItems, setCartItems, getProduct }) => {
  // Increase quantity function
  const [customerName, setCustomerName] = useState("");

  const navigate = useNavigate();

  const increaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrease quantity function
  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item._id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove item from cart
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item._id !== id));
  };

  // Calculate total price
  const calculateTotal = () => {
    return cartItems.reduce(
      (acc, item) => acc + item.sellingPrice * item.quantity,
      0
    );
  };

  // Handle invoices navigation
  const handleViewInvoices = () => {
    navigate("/invoices");
  };

  // Cart.jsx ke andar
  const handleCompleteSale = async () => {
    const orderData = {
      products: cartItems.map((item) => ({
        productId: item._id,
        quantity: item.quantity,
      })),
      totalAmount: calculateTotal(),
      paymentType: "cash", // tum dropdown se "cash" / "card" ya "upi" choose kar sakti ho
      customerName, // ya tum isko bhi input field se set kar sakti ho
    };
    try {
      await axiosInstance.post("/v3/order/create", orderData);

      // Order save hone ke baad:
      getProduct();

      // alert("Order completed successfully!");
      setCartItems([]);
      setCustomerName("");
    } catch (error) {
      console.error("Order failed:", error);
      alert("Failed to complete sale");
    }
  };

  return (
    <div className="w-full bg-white border-l p-6 h-screen overflow-y-auto">
      <h2 className="text-xl font-bold mb-4">Current Order</h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No items in cart</p>
      ) : (
        <>
          {/* Cart Items */}
          <div className="space-y-3 mb-6 max-h-96 w-full overflow-y-auto">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="flex items-center justify-between bg-gray-50 p-3 rounded"
              >
                <div className="flex-1">
                  <h4 className="font-medium">{item.name}</h4>
                  <p className="text-sm text-gray-600">
                    PKR {item.sellingPrice} each
                  </p>
                  <p className="text-xs text-gray-500">
                    Subtotal: PKR{" "}
                    {(item.sellingPrice * item.quantity).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQty(item._id)}
                    className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => increaseQty(item._id)}
                    className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="w-8 h-8 bg-gray-500 text-white rounded-full flex items-center justify-center hover:bg-gray-600 ml-2 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Total Section */}
          <div className="border-t pt-4">
            {/* Item Count */}
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>
                Items: {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
              <span>Products: {cartItems.length}</span>
            </div>

            {/* Grand Total */}
            <div className="flex justify-between text-xl font-bold mb-4">
              <span>Total:</span>
              <span className="text-green-600">
                PKR {calculateTotal().toLocaleString()}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <button
                onClick={handleCompleteSale}
                className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 font-semibold transition-colors"
              >
                Complete Sale
              </button>
              <input
                type="text"
                placeholder="Customer Name"
                className="px-3 w-full py-2 border focus:outline-none rounded-md"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
              <button
                onClick={handleViewInvoices}
                className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 font-medium transition-colors flex items-center justify-center gap-2"
              >
                <FileText size={16} />
                View Invoices
              </button>

              <button
                onClick={() => {
                  setCartItems([]);
                  setCustomerName("");
                }}
                className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 font-medium transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;

import React, { useEffect, useState } from "react";
import Cart from "./UI/Cart";
import axiosInstance from "../utils/axiosInstance";
import { Auth } from "../context/AuthContext";
import HomeProduct from "./UI/HomeProduct";
import { useNavigate } from "react-router-dom";

const Center = () => {
  const { user } = Auth();
  const [products, setProducts] = useState(null);
  const [inputBar, setInputBar] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true); // ✅ Loading state

  const navigate = useNavigate();
  console.log(user);

  useEffect(() => {
    getProduct();
  }, []);

  const getProduct = async () => {
    try {
      setLoading(true); // Start loading
      const res = await axiosInstance.get("v2/product/get");
      setProducts(res.data);
    } catch (error) {
      console.error("Error fetching products", error);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  const filteredProducts = products?.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.barcode.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // const categories =
  //   [
  //     ...new Set(products?.map((product) => product.category).filter(Boolean)),
  //   ] || [];

  const categories = products?.length
    ? [...new Set(products.map((product) => product.category).filter(Boolean))]
    : [];

  const addToCart = (product) => {
    setCartItems((prevCart) => {
      const existing = prevCart.find((item) => item._id === product._id);
      if (existing) {
        return prevCart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const handleProductClick = (productId) => {
    const selectedProduct = products.find((p) => p._id === productId);
    if (selectedProduct && selectedProduct.stock > 0) {
      addToCart(selectedProduct);
    }
  };

  const handleBarcodeSearch = () => {
    const foundBarcode = products.find(
      (product) => product.barcode === inputBar
    );
    if (foundBarcode) {
      if (foundBarcode.stock > 0) {
        addToCart(foundBarcode);
        setInputBar("");
      } else {
        alert("Out of Stock");
      }
    } else {
      alert("Product not found");
    }
  };
  if (user?.role === "admin") {
    navigate("/user");
    return;
  }
  return (
    <>
      <div className="bg-gray-200 w-[80%] p-6 max-h-[100vh] overflow-hidden flex flex-col">
        <h1 className="text-2xl font-bold mb-4">Products</h1>

        {/* Manual Barcode Entry */}
        <div className="bg-blue-50 p-4 rounded-xl">
          <h3 className="font-semibold">Manual Barcode Entry</h3>
          <div className="flex items-center mt-3 gap-3">
            <input
              type="text"
              placeholder="Enter barcode manually..."
              className="w-full border py-1.5 rounded-md pl-2"
              value={inputBar}
              onChange={(e) => setInputBar(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleBarcodeSearch()}
            />
            <button
              onClick={handleBarcodeSearch}
              className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
            >
              Search
            </button>
          </div>
        </div>

        {/* Search + Filter */}
        <div className="mt-4">
          <div className="flex gap-6">
            <input
              type="text"
              placeholder="Search products or barcode..."
              className="w-full border py-1.5 rounded-md pl-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              className="px-4 pr-7 py-2 border rounded-lg"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Products Grid / Loading State */}
        {user?.userStatus ? (
          <div className="flex-1 mt-5 overflow-y-auto pr-2">
            {loading ? (
              <div className="flex justify-center items-center h-full">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500"></div>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-4">
                {filteredProducts?.map?.((product) => (
                  <HomeProduct
                    key={product._id}
                    product={product}
                    handleProductClick={handleProductClick}
                  />
                ))}
              </div>
            )}

            {/* No products found message */}
            {!loading && filteredProducts?.length === 0 && searchQuery && (
              <div className="text-center text-gray-500 mt-8">
                No products found matching "{searchQuery}"
              </div>
            )}
          </div>
        ) : (
          <h1>Offline</h1>
        )}
      </div>

      {/* Cart */}
      <div className="w-[38%]">
        {user?.userStatus ? (
          <Cart
            cartItems={cartItems}
            setCartItems={setCartItems}
            getProduct={getProduct}
          />
        ) : (
          <h1>Offline</h1>
        )}
      </div>
    </>
  );
};

export default Center;

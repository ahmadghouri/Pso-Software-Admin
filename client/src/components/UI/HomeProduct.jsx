import React from "react";

function HomeProduct({ product, handleProductClick }) {
  return (
    <>
      <div
        key={product._id}
        className={`p-4 rounded-lg shadow transition-shadow cursor-pointer bg-white hover:shadow-md ${
          product.stock === 0 ? "opacity-50 cursor-not-allowed" : ""
        }`}
        onClick={() => handleProductClick(product._id)}
      >
        <div className="text-4xl text-center mb-2">{product.Image}</div>
        <h2 className="text-center font-semibold">{product.name}</h2>
        <h3 className="text-blue-600 font-bold text-center">
          PKR: {product.sellingPrice}
        </h3>
        <p className="text-sm text-center font-semibold">
          {product.stock === 0 ? "Out of stock" : `Stock: ${product.stock}`}
        </p>
        <p className="mt-2 text-xs text-center text-gray-400 font-mono">
          {product.barcode}
        </p>
      </div>
    </>
  );
}

export default HomeProduct;

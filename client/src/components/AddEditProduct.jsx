import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";

const AddEditProduct = () => {
  const { id } = useParams(); // If id exists => edit mode
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    sellingPrice: "",
    Image: "",
    stock: "",
    barcode: "",
  });

  // Auto generate barcode for new product

  const generateBarcode = () => {
    const newBarcode = Math.floor(100000000000 + Math.random() * 900000000000);
    setFormData((prev) => ({ ...prev, barcode: newBarcode.toString() }));
  };

  useEffect(() => {
    if (!isEditMode) {
      generateBarcode();
    }
  }, [isEditMode]);

  // Fetch product if in edit mode
  useEffect(() => {
    if (isEditMode) {
      axiosInstance.post(`/v2/product/single/${id}`).then((res) => {
        setFormData(res.data);
      });
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditMode) {
        await axiosInstance.put(`/v2/product/update/${id}`, formData);
      } else {
        await axiosInstance.post("/v2/product/create", formData);
      }
      navigate("/product");
    } catch (err) {
      console.error("Error saving product:", err);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-6 shadow-md rounded-md">
      <h2 className="text-2xl font-bold mb-4">
        {isEditMode ? "Edit Product" : "Add New Product"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          className="w-full border px-3 py-2 rounded-md"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="Image"
          placeholder="📦"
          className="w-full border px-3 py-2 rounded-md"
          value={formData.Image}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          className="w-full border px-3 py-2 rounded-md"
          value={formData.category}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="sellingPrice"
          placeholder="Selling Price"
          className="w-full border px-3 py-2 rounded-md"
          value={formData.sellingPrice}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="stock"
          placeholder="Stock Quantity"
          className="w-full border px-3 py-2 rounded-md"
          value={formData.stock}
          onChange={handleChange}
          required
        />

        <div className="flex items-center gap-2">
          <input
            type="text"
            name="barcode"
            value={formData.barcode}
            readOnly
            className="w-full border px-3 py-2 rounded-md bg-gray-100"
          />
          {!isEditMode && (
            <button
              type="button"
              onClick={generateBarcode}
              className="bg-gray-200 hover:bg-gray-300 text-sm px-3 py-1 rounded"
            >
              🔄
            </button>
          )}
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {isEditMode ? "Update Product" : "Save Product"}
        </button>
      </form>
    </div>
  );
};

export default AddEditProduct;

import { Plus, SquarePen, Trash2, Search } from "lucide-react";
import axiosInstance from "../utils/axiosInstance";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Product = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(null);

  const getAllProduct = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/v2/product/get");
      setProducts(res.data);
      setFilteredProducts(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    try {
      setLoading(true);
      await axiosInstance.delete(`/v2/product/delete/${productId}`);
      getAllProduct();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchValue) => {
    setSearchTerm(searchValue);

    if (!searchValue.trim()) {
      setFilteredProducts(products);
      return;
    }

    const filtered = products?.filter((product) => {
      const nameMatch = product.name
        ?.toLowerCase()
        .includes(searchValue.toLowerCase());
      const barcodeMatch = product.barcode
        ?.toLowerCase()
        .includes(searchValue.toLowerCase());
      return nameMatch || barcodeMatch;
    });

    setFilteredProducts(filtered);
  };

  useEffect(() => {
    getAllProduct();
  }, []);

  const renderBarcode = (barcode) => {
    return (
      <div className="flex items-center justify-center bg-white p-2 border ">
        <div className="flex space-x-px">
          {Array.from(barcode).map((digit, index) => (
            <div
              key={index}
              className="bg-black"
              style={{
                width: `${2 + (parseInt(digit) % 3)}px`,
                height: "20px",
              }}
            />
          ))}
        </div>
        <div className="ml-2 text-xs font-mono">{barcode}</div>
      </div>
    );
  };

  return (
    <div className="flex-1 p-6 max-h-[100vh] overflow-y-scroll">
      <div className="pb-4 flex justify-between">
        <h2 className="font-bold text-2xl">Product Management</h2>
        <Link
          to="/add-product"
          className="bg-blue-500 w-fit text-white px-4 py-2 rounded-lg hover:bg-blue-600 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </Link>
      </div>

      {/* Search Bar */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by product name or barcode..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white relative shadow rounded-md overflow-hidden min-h-[300px] flex justify-center items-center">
        {loading ? (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center w-full">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading All Product...</p>
            </div>
          </div>
        ) : (
          <table className="w-full absolute top-0">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3">Product</th>
                <th className="text-left px-6 py-3">Barcode</th>
                <th className="text-left px-6 py-3">Category</th>
                <th className="text-left px-6 py-3">Price</th>
                <th className="text-left px-6 py-3">Stock</th>
                <th className="text-left px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProducts?.map?.((product) => (
                <tr key={product._id}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{product.Image}</span>
                      <span className="font-medium">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="font-mono text-sm">{product.barcode}</div>
                      <div className="scale-75 origin-left">
                        {renderBarcode(product.barcode)}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">{product.category}</td>
                  <td className="px-6 py-4">{product.sellingPrice}</td>
                  <td className="px-6 py-4">{product.stock}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        className="text-red-600 hover:text-red-800"
                        onClick={() => handleDelete(product._id)}
                      >
                        <Trash2 size={18} />
                      </button>
                      <button
                        className="text-blue-600 hover:text-blue-800"
                        onClick={() => navigate(`/edit-product/${product._id}`)}
                      >
                        <SquarePen size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredProducts?.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    No products found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Product;

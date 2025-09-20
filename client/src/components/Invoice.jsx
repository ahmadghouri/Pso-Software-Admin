import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";

// import { ArrowLeft, Download, Print } from "lucide-react";
import axiosInstance from "../utils/axiosInstance";
import { Auth } from "../context/AuthContext";

const Invoice = () => {
  const { user } = Auth();
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        const res = await axiosInstance.get(`/v3/order/single/${orderId}`);
        setOrder(res.data);
        console.log(res.data);
      } catch (error) {
        console.error("Failed to fetch invoice", error);
      }
    };

    fetchInvoice();
  }, [orderId]);

  const handlePrint = () => {
    window.print();
  };

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Invoice...</p>
        </div>
      </div>
    );
  }

  return (
    // <div className="min-h-screen bg-gray-50 py-6 mx-auto max-h-[100vh] overflow-y-scroll">
    //   {/* Action Buttons - Hidden when printing */}
    //   <div className="max-w-2xl mx-auto px-6 mb-6 print:hidden">
    //     <div className="flex justify-between items-center">
    //       <button
    //         onClick={handleGoBack}
    //         className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
    //       >
    //         {/* <ArrowLeft size={18} /> */}
    //         Back to Invoices
    //       </button>

    //       <div className="flex gap-2">
    //         <button
    //           onClick={handlePrint}
    //           className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
    //         >
    //           {/* <Print size={18} /> */}
    //           Print
    //         </button>
    //       </div>
    //     </div>
    //   </div>

    //   {/* Invoice Content */}
    //   <div className="max-w-2xl mx-auto p-6 bg-white border rounded-md shadow-md print:shadow-none print:border-none">
    //     {/* Company Header */}
    //     <div className="text-center mb-8 border-b pb-6">
    //       <h1 className="text-3xl font-bold text-gray-800 mb-2">INVOICE</h1>
    //       <p className="text-gray-600">Your Store Name</p>
    //       <p className="text-sm text-gray-500">
    //         123 Store Address, City, Country
    //       </p>
    //     </div>

    //     {/* Invoice Header */}
    //     <div className="flex justify-between mb-8 text-sm">
    //       <div className="space-y-2">
    //         <div>
    //           <span className="font-semibold text-gray-700">Bill To:</span>
    //           <p className="text-gray-800 font-medium">{order.customerName}</p>
    //         </div>
    //         <div>
    //           <span className="font-semibold text-gray-700">
    //             Payment Method:
    //           </span>
    //           <p className="text-gray-800 capitalize">{order.paymentType}</p>
    //         </div>
    //       </div>
    //       <div className="text-right space-y-2">
    //         <div>
    //           <span className="font-semibold text-gray-700">Invoice #:</span>
    //           <p className="text-gray-800 font-mono">
    //             #{order._id.slice(-8).toUpperCase()}
    //           </p>
    //         </div>
    //         <div>
    //           <span className="font-semibold text-gray-700">Date:</span>
    //           <p className="text-gray-800">
    //             {new Date(order.createdAt).toLocaleDateString()}
    //           </p>
    //         </div>
    //         <div>
    //           <span className="font-semibold text-gray-700">Time:</span>
    //           <p className="text-gray-800">
    //             {new Date(order.createdAt).toLocaleTimeString()}
    //           </p>
    //         </div>
    //       </div>
    //     </div>

    //     {/* Product Table */}
    //     <div className="mb-8">
    //       <table className="w-full border-collapse">
    //         <thead>
    //           <tr className="bg-gray-50 border-b-2 border-gray-200">
    //             <th className="text-left py-3 px-4 font-semibold text-gray-700">
    //               Product
    //             </th>
    //             <th className="text-center py-3 px-4 font-semibold text-gray-700">
    //               Qty
    //             </th>
    //             <th className="text-right py-3 px-4 font-semibold text-gray-700">
    //               Price
    //             </th>
    //             <th className="text-right py-3 px-4 font-semibold text-gray-700">
    //               Subtotal
    //             </th>
    //           </tr>
    //         </thead>
    //         <tbody>
    //           {order.products.map((item, i) => (
    //             <tr
    //               key={i}
    //               className="border-b border-gray-100 hover:bg-gray-50"
    //             >
    //               <td className="py-3 px-4">
    //                 <div className="font-medium text-gray-800">
    //                   {item.name || "N/A"}
    //                 </div>
    //               </td>
    //               <td className="py-3 px-4 text-center text-gray-700">
    //                 {item.quantity}
    //               </td>
    //               <td className="py-3 px-4 text-right text-gray-700">
    //                 PKR {item.sellingPrice?.toLocaleString() || "0"}
    //               </td>
    //               <td className="py-3 px-4 text-right font-medium text-gray-800">
    //                 PKR{" "}
    //                 {(
    //                   item.quantity * (item.sellingPrice || 0)
    //                 ).toLocaleString()}
    //               </td>
    //             </tr>
    //           ))}
    //         </tbody>
    //       </table>
    //     </div>

    //     {/* Summary Section */}
    //     <div className="border-t-2 border-gray-200 pt-6">
    //       <div className="flex justify-end">
    //         <div className="w-64">
    //           <div className="flex justify-between py-2 text-gray-600">
    //             <span>Items:</span>
    //             <span>
    //               {order.products.reduce((acc, item) => acc + item.quantity, 0)}
    //             </span>
    //           </div>
    //           <div className="flex justify-between py-2 text-gray-600 border-b border-gray-200">
    //             <span>Products:</span>
    //             <span>{order.products.length}</span>
    //           </div>
    //           <div className="flex justify-between py-4 text-xl font-bold text-gray-800">
    //             <span>Total Amount:</span>
    //             <span className="text-green-600">
    //               PKR {order.totalAmount.toLocaleString()}
    //             </span>
    //           </div>
    //         </div>
    //       </div>
    //     </div>

    //     {/* Footer */}
    //     <div className="mt-12 pt-8 border-t border-gray-200 text-center">
    //       <p className="text-gray-600 mb-2">Thank you for shopping with us!</p>
    //       <p className="text-sm text-gray-500">
    //         For any queries, please contact us at support@yourstore.com
    //       </p>
    //     </div>
    //   </div>
    // </div>
    <div className="min-h-screen bg-gray-50 py-6 mx-auto max-h-[100vh] overflow-y-scroll">
      {/* Action Buttons - Hidden when printing */}
      <div className="max-w-4xl mx-auto mb-6 print:hidden">
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-all"
          >
            Print
          </button>
        </div>
      </div>

      {/* Invoice Container */}
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-10 border print:shadow-none print:border-none">
        {/* Header */}
        <div className="text-center mb-10 border-b pb-6">
          <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
            INVOICE
          </h1>
          <p className="text-gray-600 mt-2">
            {user.shopName || "Your Store Name"}
          </p>
          <p className="text-sm text-gray-500">
            {user.shopAddress || "123 Store Address, City, Country"}
          </p>
        </div>

        {/* Invoice Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm mb-10">
          <div className="space-y-2">
            <p>
              <span className="font-semibold text-gray-700">Bill To: </span>
              <span className="text-gray-800 font-medium">
                {order.customerName || "User"}
              </span>
            </p>
            <p>
              <span className="font-semibold text-gray-700">
                Payment Method:{" "}
              </span>
              <span className="capitalize">{order.paymentType}</span>
            </p>
          </div>
          <div className="space-y-2 text-sm sm:text-right">
            <p>
              <span className="font-semibold text-gray-700">Invoice #: </span>
              <span className="font-mono text-gray-800">
                #{order._id.slice(-8).toUpperCase()}
              </span>
            </p>
            <p>
              <span className="font-semibold text-gray-700">Date: </span>
              {new Date(order.createdAt).toLocaleDateString()}
            </p>
            <p>
              <span className="font-semibold text-gray-700">Time: </span>
              {new Date(order.createdAt).toLocaleTimeString()}
            </p>
          </div>
        </div>

        {/* Product Table */}
        <div className="overflow-x-auto mb-10">
          <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Product</th>
                <th className="text-center px-4 py-3 font-semibold">Qty</th>
                <th className="text-right px-4 py-3 font-semibold">Price</th>
                <th className="text-right px-4 py-3 font-semibold">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.products.map((item, i) => (
                <tr
                  key={i}
                  className="border-t border-gray-100 hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3 text-gray-800 font-medium">
                    {item.name || "N/A"}
                  </td>
                  <td className="px-4 py-3 text-center text-gray-700">
                    {item.quantity}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-700">
                    PKR {item.sellingPrice?.toLocaleString() || "0"}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-gray-800">
                    PKR{" "}
                    {(
                      item.quantity * (item.sellingPrice || 0)
                    ).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="flex justify-end mb-12">
          <div className="w-full max-w-sm space-y-3 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Total Items:</span>
              <span>
                {order.products.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Unique Products:</span>
              <span>{order.products.length}</span>
            </div>
            <div className="flex justify-between border-t pt-4 text-lg font-bold text-gray-800">
              <span>Total Amount:</span>
              <span className="text-green-600">
                PKR {order.totalAmount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
        {/* QR Code Section */}
        <div className="flex justify-center mt-10 print:flex print:justify-center">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-2">
              Scan to view invoice online:
            </p>
            <QRCodeCanvas
              value={`http://localhost:5173/invoice/${order._id}`} // Replace with your actual domain
              size={120}
              bgColor="#ffffff"
              fgColor="#000000"
              level="H"
              includeMargin={true}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="border-t pt-6 text-center text-sm text-gray-500">
          <p>Thank you for shopping with us!</p>
          <p className="mt-1">Need help? Email us at support@yourstore.com</p>
        </div>
        <div className="mt-8 text-center text-sm text-gray-500">
          Developed by Ahmad Ghouri <br /> ahmadghouriweb@gmail.com <br />{" "}
          03117328639
        </div>
      </div>
    </div>
  );
};

export default Invoice;

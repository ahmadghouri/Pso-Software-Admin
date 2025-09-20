import { CreditCard, Eye, User } from "lucide-react";
import React from "react";

function InvoicesCard({ order, handleViewInvoice }) {
  return (
    <>
      <tr className="hover:bg-gray-50">
        <td className="px-6 py-4 whitespace-nowrap">
          <div className="text-sm font-medium text-gray-900 font-mono">
            #{order._id.slice(-8).toUpperCase()}
          </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <div className="flex items-center">
            <User size={16} className="text-gray-400 mr-2" />
            <div className="text-sm text-gray-900">{order.customerName}</div>
          </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <div className="text-sm text-gray-900">
            {new Date(order.createdAt).toLocaleDateString()}
          </div>
          <div className="text-sm text-gray-500">
            {new Date(order.createdAt).toLocaleTimeString()}
          </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <div className="flex items-center">
            <CreditCard size={16} className="text-gray-400 mr-2" />
            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 capitalize">
              {order.paymentType}
            </span>
          </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <div className="text-sm text-gray-900">
            {order.products?.length || 0} items
          </div>
          <div className="text-sm text-gray-500">
            {order.products?.reduce((acc, item) => acc + item.quantity, 0) || 0}{" "}
            qty
          </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <div className="text-sm font-semibold text-green-600">
            PKR {order.totalAmount?.toLocaleString() || 0}
          </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <button
            onClick={() => handleViewInvoice(order._id)}
            className="inline-flex items-center gap-1 px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
          >
            <Eye size={14} />
            View
          </button>
        </td>
      </tr>
    </>
  );
}

export default InvoicesCard;

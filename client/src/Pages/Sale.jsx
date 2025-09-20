import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Calendar, TrendingUp, ShoppingCart, DollarSign } from "lucide-react";
import axiosInstance from "../utils/axiosInstance";

const Sale = () => {
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dateRange, setDateRange] = useState({
    from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    to: new Date().toISOString().split("T")[0],
  });
  const [chartType, setChartType] = useState("line");

  const fetchSalesData = async (from, to) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axiosInstance.get(
        `/v3/order/chart?from=${from}&to=${to}`
      );
      setSalesData(res.data);
    } catch (err) {
      setError("Failed to fetch sales data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalesData(dateRange.from, dateRange.to);
  }, [dateRange]);

  const handleDateChange = (field, value) => {
    setDateRange((prev) => ({ ...prev, [field]: value }));
  };

  const totalSales = salesData.reduce((sum, item) => sum + item.sales, 0);
  const totalOrders = salesData.reduce((sum, item) => sum + item.orders, 0);
  const avgOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen w-full max-h-[100vh] overflow-y-scroll">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4 lg:mb-0">
              Daily Sales Analytics
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">From:</span>
                <input
                  type="date"
                  value={dateRange.from}
                  onChange={(e) => handleDateChange("from", e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">To:</span>
                <input
                  type="date"
                  value={dateRange.to}
                  onChange={(e) => handleDateChange("to", e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <StatCard
              label="Total Sales"
              value={formatCurrency(totalSales)}
              icon={<DollarSign />}
              color="blue"
            />
            <StatCard
              label="Total Orders"
              value={totalOrders.toLocaleString()}
              icon={<ShoppingCart />}
              color="green"
            />
            <StatCard
              label="Avg Order Value"
              value={formatCurrency(avgOrderValue)}
              icon={<TrendingUp />}
              color="purple"
            />
          </div>

          {/* Chart Type Switcher */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-gray-700">
              Chart Type:
            </span>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <ChartButton
                label="Line Chart"
                active={chartType === "line"}
                onClick={() => setChartType("line")}
              />
              <ChartButton
                label="Bar Chart"
                active={chartType === "bar"}
                onClick={() => setChartType("bar")}
              />
            </div>
          </div>

          {/* Chart */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            {loading ? (
              <div className="flex justify-center items-center h-96">
                Loading...
              </div>
            ) : error ? (
              <div className="text-red-600 text-center">{error}</div>
            ) : (
              <ResponsiveContainer width="100%" height={400}>
                {chartType === "line" ? (
                  <LineChart
                    data={salesData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickFormatter={formatDate} />
                    <YAxis />
                    <Tooltip
                      formatter={(value, name) => [
                        name === "sales" ? formatCurrency(value) : value,
                        name,
                      ]}
                      labelFormatter={(date) =>
                        new Date(date).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        })
                      }
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="sales"
                      stroke="#3b82f6"
                      strokeWidth={3}
                    />
                    <Line
                      type="monotone"
                      dataKey="orders"
                      stroke="#10b981"
                      strokeWidth={3}
                    />
                  </LineChart>
                ) : (
                  <BarChart
                    data={salesData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickFormatter={formatDate} />
                    <YAxis />
                    <Tooltip
                      formatter={(value, name) => [
                        name === "sales" ? formatCurrency(value) : value,
                        name,
                      ]}
                      labelFormatter={(date) =>
                        new Date(date).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        })
                      }
                    />
                    <Legend />
                    <Bar dataKey="sales" fill="#3b82f6" />
                    <Bar dataKey="orders" fill="#10b981" />
                  </BarChart>
                )}
              </ResponsiveContainer>
            )}
          </div>

          {/* Table */}
          {salesData.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Daily Breakdown
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Sales
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Orders
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Avg Order Value
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {salesData
                      .slice()
                      .reverse()
                      .map((item) => (
                        <tr key={item.date} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {new Date(item.date).toLocaleDateString("en-US", {
                              weekday: "long",
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900 text-right font-medium">
                            {formatCurrency(item.sales)}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900 text-right">
                            {item.orders}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900 text-right">
                            {formatCurrency(item.sales / item.orders)}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon, color }) => {
  const colorMap = {
    blue: {
      from: "from-blue-500",
      to: "to-blue-600",
      text: "text-blue-100",
      icon: "text-blue-200",
    },
    green: {
      from: "from-green-500",
      to: "to-green-600",
      text: "text-green-100",
      icon: "text-green-200",
    },
    purple: {
      from: "from-purple-500",
      to: "to-purple-600",
      text: "text-purple-100",
      icon: "text-purple-200",
    },
  };

  const c = colorMap[color] || colorMap.blue;

  return (
    <div
      className={`bg-gradient-to-r ${c.from} ${c.to} rounded-lg p-6 text-white`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className={`${c.text} text-sm font-medium`}>{label}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className={`h-8 w-8 ${c.icon}`}>{icon}</div>
      </div>
    </div>
  );
};

const ChartButton = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
      active
        ? "bg-white text-blue-600 shadow-sm"
        : "text-gray-600 hover:text-gray-900"
    }`}
  >
    {label}
  </button>
);

export default Sale;

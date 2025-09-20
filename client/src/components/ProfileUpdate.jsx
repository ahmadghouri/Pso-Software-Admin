import { useEffect, useState } from "react";
import { Auth } from "../context/AuthContext";
import axiosInstance from "../utils/axiosInstance";

const ProfileUpdate = () => {
  const { user } = Auth();

  const [formData, setFormData] = useState({
    phone: "",
    shopName: "",
    shopAddress: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setFormData({
          phone: user.phone || "",
          shopName: user.shopName || "",
          shopAddress: user.shopAddress || "",
        });
      } catch (error) {
        console.error("Failed to fetch profile", error);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axiosInstance.put("/v1/auth/update", formData);
      console.log(res);

      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage("Failed to update profile");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Update Profile</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className=" text-sm font-bold">Phone Number</label>
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded mt-1"
        />

        <label className=" text-sm font-bold">Shop Name</label>
        <input
          type="text"
          name="shopName"
          placeholder="Shop Name"
          value={formData.shopName}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded mt-1"
        />

        <label className=" text-sm font-bold">Shop Address</label>
        <input
          type="text"
          name="shopAddress"
          placeholder="Shop Address"
          value={formData.shopAddress}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded mt-1"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Profile"}
        </button>
      </form>

      {message && (
        <p className="mt-4 text-center text-sm text-green-600">{message}</p>
      )}
    </div>
  );
};

export default ProfileUpdate;

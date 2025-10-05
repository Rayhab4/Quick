import React, { useState, useEffect } from "react";
import { FiUser, FiMapPin, FiCalendar, FiClock, FiGlobe } from "react-icons/fi";

interface RideRequest {
  name: string;
  location: string;
  pickupDate: string;
  pickupTime: string;
  timezone: string;
}

const AddRide: React.FC = () => {
  const [formData, setFormData] = useState<RideRequest>({
    name: "",
    location: "",
    pickupDate: "",
    pickupTime: "",
    timezone: "Africa/Kigali",
  });

  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    const rwandaTime = new Date(now.getTime() - offset + 2 * 60 * 60 * 1000);

    setFormData((prev) => ({
      ...prev,
      pickupDate: rwandaTime.toISOString().slice(0, 10),
      pickupTime: rwandaTime.toTimeString().slice(0, 5),
    }));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Ride Request Submitted:", formData);
    setSuccess(true);

    setFormData({
      name: "",
      location: "",
      pickupDate: "",
      pickupTime: "",
      timezone: "Africa/Kigali",
    });

    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-white p-4">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-lg">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-6">
          Request a Car Pickup
        </h2>

        {success && (
          <p className="text-green-600 text-center font-medium mb-4 animate-pulse">
            Ride request submitted successfully!
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <FiUser className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div className="relative">
            <FiMapPin className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              name="location"
              placeholder="Pickup Location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-3 sm:space-y-0">
            <div className="relative flex-1">
              <FiCalendar className="absolute left-3 top-3 text-gray-400" />
              <input
                type="date"
                name="pickupDate"
                value={formData.pickupDate}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl px-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <div className="relative flex-1">
              <FiClock className="absolute left-3 top-3 text-gray-400" />
              <input
                type="time"
                name="pickupTime"
                value={formData.pickupTime}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl px-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>
          </div>

          <div className="relative">
            <FiGlobe className="absolute left-3 top-3 text-gray-400" />
            <select
              name="timezone"
              value={formData.timezone}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >
              <option value="">-- Select Time Zone --</option>
              <option value="Africa/Kigali">Africa/Kigali (GMT+2)</option>
              <option value="Africa/Nairobi">Africa/Nairobi (GMT+3)</option>
              <option value="Europe/London">Europe/London (GMT+1)</option>
              <option value="America/New_York">America/New_York (GMT-4)</option>
              <option value="Asia/Dubai">Asia/Dubai (GMT+4)</option>
              <option value="Asia/Tokyo">Asia/Tokyo (GMT+9)</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition transform hover:-translate-y-0.5 shadow-lg"
          >
            <FiMapPin /> Request Ride
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddRide;

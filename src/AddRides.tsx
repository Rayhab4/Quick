import React, { useState, useEffect } from "react";
import { FiUser, FiMapPin, FiCalendar, FiClock, FiGlobe, FiSend } from "react-icons/fi";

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
    timezone: "Kimironko",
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("🚗 Ride Request Submitted:", formData);
    setSuccess(true);

    setFormData({
      name: "",
      location: "",
      pickupDate: "",
      pickupTime: "",
      timezone: "Kimironko",
    });

    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 px-4">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-lg transform transition-all duration-500 hover:scale-[1.02]">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">🚘 Request a Car Pickup</h2>

        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-xl text-center font-medium mb-4 animate-pulse">
            ✅ Ride request submitted successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name Field */}
          <div className="relative">
            <FiUser className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-10 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          {/* Location Field */}
          <div className="relative">
            <FiMapPin className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              name="location"
              placeholder="Pickup Location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-10 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          {/* Date and Time Fields */}
          <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-3 sm:space-y-0">
            <div className="relative flex-1">
              <FiCalendar className="absolute left-3 top-3 text-gray-400" />
              <input
                type="date"
                name="pickupDate"
                value={formData.pickupDate}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl px-10 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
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
                className="w-full border border-gray-300 rounded-xl px-10 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>
          </div>

          {/* Timezone Dropdown */}
          <div className="relative">
            <FiGlobe className="absolute left-3 top-3 text-gray-400" />
            <select
              name="timezone"
              value={formData.timezone}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-10 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition bg-white"
            >
              <option value="">-- Select Pickup Zone --</option>
              <option value="Kimironko">Kimironko</option>
              <option value="Kimisagara">Kimisagara</option>
              <option value="Remera">Remera</option>
              <option value="Nyamirambo">Nyamirambo</option>
              <option value="Kacyiru">Kacyiru</option>
              <option value="Gikondo">Gikondo</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition transform hover:-translate-y-0.5 shadow-lg"
          >
            <FiSend className="text-lg" /> Request Ride
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddRide;

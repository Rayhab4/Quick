import React, { useState } from "react";

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    console.log("Email:", email, "Password:", password);
    setTimeout(() => setLoading(false), 1000);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Forgot password email:", forgotEmail);
    alert(`Password reset link sent to ${forgotEmail}`);
    setForgotEmail("");
    setShowForgot(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded p-6 w-80">
        <h2 className="text-2xl font-bold text-center mb-6">
          {showForgot ? "Forgot Password" : "Login"}
        </h2>

        {showForgot ? (
          <form className="space-y-4" onSubmit={handleForgotSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              required
              className="w-full border px-4 py-2 rounded"
            />
            <button
              type="submit"
              className="w-full bg-yellow-500 text-black py-2 rounded font-bold hover:bg-yellow-600 transition"
            >
              Submit
            </button>
          </form>
        ) : (
          <>
            <form className="space-y-4" onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border px-4 py-2 rounded"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border px-4 py-2 rounded"
              />
              <button
                type="submit"
                className="w-full bg-yellow-500 text-black py-2 rounded font-bold hover:bg-yellow-600 transition"
                disabled={loading}
              >
                {loading ? "Please wait..." : "Login"}
              </button>
            </form>
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setShowForgot(true)}
                className="text-blue-500 underline"
              >
                Forgot Password?
              </button>
            </div>
            <p className="text-center text-gray-500 text-sm mt-4">
              Don't have an account?{" "}
              <a href="#" className="text-blue-500 hover:underline">
                Sign up
              </a>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginPage;

import { motion } from "framer-motion";
import { useContext, useState } from "react";
import {
  HiCheckCircle,
  HiOutlineLockClosed,
  HiOutlineMail,
} from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { authContext } from "../context/authContext";

const Login = () => {
  const { login } = useContext(authContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handelSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      navigate("/");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f6f1] overflow-hidden">
      {/* Glow Background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 1 }}
        className="absolute w-[500px] h-[500px] bg-yellow-300 blur-[150px] rounded-full"
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 80, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-neutral-200"
      >
        {/* Title + Icon */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center mb-3"
        >
          <motion.div
            whileHover={{ scale: 1.2, rotate: 10 }}
            className="bg-linear-to-r from-yellow-400 to-yellow-600 p-3 rounded-full shadow-lg shadow-yellow-300/40 mb-3"
          >
            <HiCheckCircle className="text-white text-2xl" />
          </motion.div>

          <h1 className="text-3xl font-bold text-neutral-900">Welcome Back</h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-neutral-600 text-sm text-center mb-6"
        >
          Login to your account <br />
          <span className="text-neutral-500">
            Enter your email and password
          </span>
        </motion.p>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm"
          >
            {error}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handelSubmit} className="space-y-5">
          {/* Email */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            <HiOutlineMail className="absolute left-3 top-3.5 text-yellow-500 text-lg" />
            <input
              type="email"
              placeholder="Email"
              className="w-full pl-10 p-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </motion.div>

          {/* Password */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="relative"
          >
            <HiOutlineLockClosed className="absolute left-3 top-3.5 text-yellow-500 text-lg" />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 p-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </motion.div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            className="w-full bg-linear-to-r from-yellow-400 to-yellow-600 text-white p-3 rounded-xl font-medium hover:from-yellow-500 hover:to-yellow-700 hover:shadow-lg hover:shadow-yellow-300/40 transition-all duration-300 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </motion.button>
        </form>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-sm text-center text-neutral-600 mt-6"
        >
          Don't have an account?{" "}
          <span className="text-yellow-500 cursor-pointer hover:underline">
            Register
          </span>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Login;

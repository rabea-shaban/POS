import { AnimatePresence, motion } from "framer-motion";
import { Bell, Menu, Rocket, User } from "lucide-react";
import { useContext, useState } from "react";
import { HiX } from "react-icons/hi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authContext } from "../context/authContext";
const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setisMobileMenuOpen] = useState(false);
  const { user, logout } = useContext(authContext);
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Invoice", path: "/invoice" },
    { name: "Coustmer", path: "/coustmer" },
    { name: "Reports", path: "/reports" },
    { name: "Notificstions", path: "/notificstions" },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full backdrop-blur-lg bg-[#f8f6f1] border-b border-neutral-300 shadow-md"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center  px-6 py-4">
        <motion.div
          initial={{
            opacity: 0,
            y: -10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="flex items-center gap-2  font-bold text-xl  text-neutral-900"
        >
          <Rocket className="w-6 h-6 text-yellow-500" />
          <span>POS System</span>
        </motion.div>
        {/* Disktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <motion.div
              key={link.path}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                key={link.path}
                to={link.path}
                className={`hover:text-yellow-500 relative text-sm font-medium transition-all duration-300 ${
                  location.pathname === link.path
                    ? "text-yellow-500"
                    : "text-neutral-700"
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500 w-full rounded-full"
                  />
                )}
              </Link>
            </motion.div>
          ))}

          {user ? (
            <div className="flex items-center gap-4">
              {/* Notification Icon */}
              <Link to={"/notifications"}>
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ duration: 0.2 }}
                  className="relative cursor-pointer"
                >
                  <Bell size={22} className="text-yellow-500" />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                </motion.div>
              </Link>
              {/* User Avatar */}
              <Link to="/profile">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.2 }}
                  className="relative cursor-pointer"
                >
                  <User size={22} className="text-yellow-500" />
                </motion.div>
              </Link>
              {/* Logout Button */}
              <button
                onClick={() => { logout(); navigate("/login"); }}
                className="ml-2 bg-linear-to-r from-yellow-400 to-yellow-600 text-white px-3 py-1 rounded-full text-sm font-medium hover:from-yellow-500 hover:to-yellow-700 hover:shadow-lg hover:shadow-yellow-300/40 transition-all duration-300"
              >
                خروج
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-sm font-medium text-yellow-500 hover:bg-linear-to-r hover:from-yellow-400 hover:to-yellow-600 hover:text-white px-3 py-1 rounded-full transition-all duration-300"
              >
                تسجيل الدخول
              </Link>
              <Link
                to="/register"
                className="bg-linear-to-r from-yellow-400 to-yellow-600 text-white px-3 py-1 rounded-full text-sm font-medium hover:from-yellow-500 hover:to-yellow-700 hover:shadow-lg hover:shadow-yellow-300/40 transition-all duration-300"
              >
                انشاء حساب
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-3">
          <button onClick={() => setisMobileMenuOpen((prev) => !prev)}>
            {isMobileMenuOpen ? <HiX /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#f8f6f1] shadow-lg rounded-lg border-t border-neutral-300 mx-4 mb-4 overflow-hidden"
          >
            <div className="flex flex-col gap-4 py-4 text-neutral-900 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setisMobileMenuOpen(false)}
                  className={`py-2 text-sm font-medium hover:text-yellow-500 transition-all duration-300 ${
                    location.pathname === link.path
                      ? "text-yellow-500"
                      : "text-neutral-700"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              {user ? (
                <div className="flex items-center gap-4 pt-2 border-t border-neutral-200">
                  <Link
                    to="/notifications"
                    onClick={() => setisMobileMenuOpen(false)}
                  >
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ duration: 0.2 }}
                      className="relative cursor-pointer"
                    >
                      <Bell size={22} className="text-yellow-500" />
                      <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    </motion.div>
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setisMobileMenuOpen(false)}
                  >
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      transition={{ duration: 0.2 }}
                      className="cursor-pointer"
                    >
                      <User size={22} className="text-yellow-500" />
                    </motion.div>
                  </Link>
                  <button
                    onClick={() => { logout(); navigate("/login"); setisMobileMenuOpen(false); }}
                    className="bg-linear-to-r from-yellow-400 to-yellow-600 text-white px-3 py-1 rounded-full text-sm font-medium hover:from-yellow-500 hover:to-yellow-700 hover:shadow-lg hover:shadow-yellow-300/40 transition-all duration-300"
                  >
                    خروج
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-4 pt-2 border-t border-neutral-200">
                  <Link
                    to="/login"
                    onClick={() => setisMobileMenuOpen(false)}
                    className="text-sm font-medium text-yellow-500 hover:bg-linear-to-r hover:from-yellow-400 hover:to-yellow-600 hover:text-white px-3 py-1 rounded-full transition-all duration-300"
                  >
                    تسجيل الدخول
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setisMobileMenuOpen(false)}
                    className="bg-linear-to-r from-yellow-400 to-yellow-600 text-white px-3 py-1 rounded-full text-sm font-medium hover:from-yellow-500 hover:to-yellow-700 hover:shadow-lg hover:shadow-yellow-300/40 transition-all duration-300"
                  >
                    انشاء حساب
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Header;

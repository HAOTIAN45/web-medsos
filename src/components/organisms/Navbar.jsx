import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { FaSearch, FaUserCircle, FaMoon, FaSignOutAlt, FaUser } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router";

export default function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const [openMenu, setOpenMenu] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        function handleClickOutSide(e) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpenMenu(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutSide);
        return () => document.removeEventListener("mousedown", handleClickOutSide);
    }, []);

    return (
        <motion.nav
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="w-full bg-white border-b shadow-sm px-6 py-4 flex items-center justify-between sticky top-0 z-50"
        >
            {/* <h1 className="text-xl font-bold text-zinc-900">SosialMediaX</h1> */}
            <img src="logo.png" alt="logo" className="h-8 w-20" />
            <div className="hidden lg:flex items-center justify-center bg-gray-100 rounded-full border px-3 py-1 w-96">
                <FaSearch className="text-gray-600" />
                <input
                    type="text"
                    placeholder="Search"
                    className="bg-transparent px-3 w-full text-sm focus:outline-none"
                />
            </div>

            <div className="relative" ref={dropdownRef}>
                <button
                    onClick={() => setOpenMenu(!openMenu)}
                    className="text-gray-800 dark:text-gray-200"
                >
                    <FaUserCircle size={30} className="text-gray-800" />
                </button>

                {openMenu && (
                    <div className="absolute right-0 mt-2 bg-white border shadow-lg rounded-lg overflow-hidden w-36 transition-all">
                        <ul className="flex flex-col text-sm">
                            <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-300 cursor-pointer">
                                <FaUser /> Profile
                            </li>
                            <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-300 cursor-pointer">
                                <FaMoon /> Dark Mode
                            </li>
                            <li className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-200 cursor-pointer" onClick={logout}>
                                <Link to="/" className="flex items-center gap-3">
                                    <FaSignOutAlt /> Logout
                                </Link>
                            </li>
                        </ul>
                    </div>
                )}
            </div>

        </motion.nav>
    )
}
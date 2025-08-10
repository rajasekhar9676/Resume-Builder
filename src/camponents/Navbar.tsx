"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
    const navItems = ["Home", "Resume", "Templates"];

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-50 bg-gradient-to-r from-slate-50 via-blue-50/80 to-indigo-50/90 backdrop-blur-sm shadow-lg border-b border-blue-100/50"
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between relative">
                {/* Left: Logo */}
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
                >
                    <Link href="/" className="hover:no-underline">
                        ResumeAI
                    </Link>
                </motion.div>

                {/* Center: Navigation Links */}
                <motion.div
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="hidden md:flex space-x-12 absolute left-1/2 transform -translate-x-1/2"
                >
                    {navItems.map((item, index) => (
                        <motion.div
                            key={item}
                            initial={{ y: -10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                            whileHover={{ y: -2 }}
                            className="transition-all duration-200"
                        >
                            <Link
                                href={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
                                className="relative group"
                            >
                                <span className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 group-hover:font-semibold">
                                    {item}
                                </span>
                                <motion.span
                                    className="absolute left-0 -bottom-1 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                                    initial={{ width: 0 }}
                                    whileHover={{ width: "100%" }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                />
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Right: Login/Register */}
                <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Link href="/login">
                        <button className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-lg font-medium hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 transition-all duration-300 text-sm shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                            Login / Register
                        </button>
                    </Link>
                </motion.div>
            </div>
        </motion.nav>
    );
}

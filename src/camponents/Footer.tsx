"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {
    const footerSections = [
        {
            title: "Product",
            links: [
                { name: "Resume Builder", href: "/resume" },
                { name: "Templates", href: "/templates" },
                { name: "AI Assistant", href: "/ai" },
                { name: "Pricing", href: "/pricing" }
            ]
        },
        {
            title: "Company",
            links: [
                { name: "About Us", href: "/about" },
                { name: "Careers", href: "/careers" },
                { name: "Blog", href: "/blog" },
                { name: "Press", href: "/press" }
            ]
        },
        {
            title: "Support",
            links: [
                { name: "Help Center", href: "/help" },
                { name: "Contact Us", href: "/contact" },
                { name: "Live Chat", href: "/chat" },
                { name: "Status", href: "/status" }
            ]
        },
        {
            title: "Legal",
            links: [
                { name: "Privacy Policy", href: "/privacy" },
                { name: "Terms of Service", href: "/terms" },
                { name: "Cookie Policy", href: "/cookies" },
                { name: "GDPR", href: "/gdpr" }
            ]
        }
    ];

    const socialLinks = [
        { name: "Twitter", href: "#", icon: "𝕏" },
        { name: "LinkedIn", href: "#", icon: "💼" },
        { name: "GitHub", href: "#", icon: "🐙" },
        { name: "Discord", href: "#", icon: "🎮" }
    ];

    return (
        <motion.footer
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mt-20 overflow-hidden"
        >
            {/* Background with gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:20px_20px]"></div>
            </div>

            {/* Main footer content */}
            <div className="relative z-10">
                {/* Top section with logo and description */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="max-w-7xl mx-auto px-6 py-12 border-b border-white/10"
                >
                    <div className="text-center mb-8">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                            className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4"
                        >
                            ResumeAI
                        </motion.div>
                        <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
                            Create professional resumes with AI-powered assistance. Stand out from the crowd with our advanced resume builder and expert templates.
                        </p>
                    </div>

                    {/* Social links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex justify-center space-x-6"
                    >
                        {socialLinks.map((social, index) => (
                            <motion.a
                                key={social.name}
                                href={social.href}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                                whileHover={{ scale: 1.2, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-white/40"
                            >
                                <span className="text-lg">{social.icon}</span>
                            </motion.a>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Links sections */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {footerSections.map((section, sectionIndex) => (
                        <motion.div
                            key={section.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 + sectionIndex * 0.1 }}
                        >
                            <h3 className="text-white font-semibold text-lg mb-4">{section.title}</h3>
                            <ul className="space-y-3">
                                {section.links.map((link, linkIndex) => (
                                    <motion.li
                                        key={link.name}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.4, delay: 0.5 + sectionIndex * 0.1 + linkIndex * 0.05 }}
                                    >
                                        <Link
                                            href={link.href}
                                            className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block"
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="max-w-7xl mx-auto px-6 py-8 border-t border-white/10"
                >
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <motion.p
                            whileHover={{ scale: 1.02 }}
                            className="text-gray-400 text-sm"
                        >
                            &copy; {new Date().getFullYear()} ResumeAI. All rights reserved.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                            className="flex items-center space-x-6 text-sm"
                        >
                            <span className="text-gray-400">Made with ❤️ for job seekers</span>
                            <div className="flex space-x-2">
                                <motion.div
                                    className="w-2 h-2 bg-green-400 rounded-full"
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                                <span className="text-green-400 text-xs">Live</span>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </motion.footer>
    );
}

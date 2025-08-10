"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "../../camponents/Navbar";
import Footer from "../../camponents/Footer";

export default function Templates() {
    const templates = [
        {
            id: "modern",
            name: "Modern Professional",
            category: "Professional",
            description: "Clean and modern design perfect for corporate roles",
            image: "📄",
            color: "from-blue-500 to-indigo-600",
            popular: true,
            exampleData: {
                name: "Sarah Johnson",
                title: "Senior Software Engineer",
                email: "sarah.johnson@techcorp.com",
                phone: "+1 (555) 123-4567",
                location: "San Francisco, CA",
                summary: "Experienced software engineer with 8+ years in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of delivering scalable solutions and leading development teams.",
                experience: [
                    {
                        company: "TechCorp Inc.",
                        position: "Senior Software Engineer",
                        duration: "2021 - Present",
                        description: "Led development of microservices architecture resulting in 40% performance improvement."
                    }
                ]
            }
        },
        {
            id: "creative",
            name: "Creative Portfolio",
            category: "Creative",
            description: "Bold and creative design for artists and designers",
            image: "🎨",
            color: "from-purple-500 to-pink-600",
            popular: false,
            exampleData: {
                name: "Alex Chen",
                title: "UI/UX Designer",
                email: "alex.chen@designstudio.com",
                phone: "+1 (555) 987-6543",
                location: "New York, NY",
                summary: "Creative UI/UX designer with 6+ years of experience crafting beautiful and functional digital experiences. Passionate about user-centered design and innovative solutions.",
                experience: [
                    {
                        company: "Design Studio",
                        position: "Senior UI/UX Designer",
                        duration: "2020 - Present",
                        description: "Designed user interfaces for mobile and web applications used by millions of users."
                    }
                ]
            }
        },
        {
            id: "minimal",
            name: "Minimal Clean",
            category: "Minimal",
            description: "Simple and elegant design that focuses on content",
            image: "⚪",
            color: "from-gray-500 to-gray-700",
            popular: false,
            exampleData: {
                name: "Michael Brown",
                title: "Product Manager",
                email: "michael.brown@productco.com",
                phone: "+1 (555) 456-7890",
                location: "Austin, TX",
                summary: "Results-driven product manager with 5+ years experience in SaaS and mobile applications. Skilled in agile methodologies and data-driven decision making.",
                experience: [
                    {
                        company: "ProductCo",
                        position: "Product Manager",
                        duration: "2022 - Present",
                        description: "Managed product roadmap and led cross-functional teams to deliver successful products."
                    }
                ]
            }
        },
        {
            id: "executive",
            name: "Executive",
            category: "Professional",
            description: "Sophisticated design for senior-level positions",
            image: "👔",
            color: "from-slate-600 to-slate-800",
            popular: true,
            exampleData: {
                name: "Dr. Emily Rodriguez",
                title: "Chief Technology Officer",
                email: "emily.rodriguez@enterprise.com",
                phone: "+1 (555) 321-0987",
                location: "Seattle, WA",
                summary: "Strategic technology leader with 15+ years of experience driving digital transformation and innovation. Proven track record of scaling engineering teams and delivering enterprise solutions.",
                experience: [
                    {
                        company: "Enterprise Solutions",
                        position: "Chief Technology Officer",
                        duration: "2019 - Present",
                        description: "Led technology strategy and digital transformation initiatives across the organization."
                    }
                ]
            }
        },
        {
            id: "tech",
            name: "Tech Savvy",
            category: "Technology",
            description: "Modern design perfect for tech professionals",
            image: "💻",
            color: "from-green-500 to-emerald-600",
            popular: false,
            exampleData: {
                name: "David Kim",
                title: "Full Stack Developer",
                email: "david.kim@startup.com",
                phone: "+1 (555) 654-3210",
                location: "Boston, MA",
                summary: "Full-stack developer with expertise in modern web technologies including React, Node.js, and cloud platforms. Passionate about clean code and scalable architecture.",
                experience: [
                    {
                        company: "StartupXYZ",
                        position: "Full Stack Developer",
                        duration: "2021 - Present",
                        description: "Built and maintained web applications using React, Node.js, and PostgreSQL."
                    }
                ]
            }
        },
        {
            id: "academic",
            name: "Academic",
            category: "Education",
            description: "Formal design suitable for academic positions",
            image: "🎓",
            color: "from-indigo-500 to-purple-600",
            popular: false,
            exampleData: {
                name: "Dr. James Wilson",
                title: "Assistant Professor",
                email: "james.wilson@university.edu",
                phone: "+1 (555) 789-0123",
                location: "Cambridge, MA",
                summary: "Academic researcher and educator with expertise in computer science and artificial intelligence. Published 20+ peer-reviewed papers and led multiple research projects.",
                experience: [
                    {
                        company: "University of Technology",
                        position: "Assistant Professor",
                        duration: "2020 - Present",
                        description: "Teaching undergraduate and graduate courses in computer science and conducting research in AI."
                    }
                ]
            }
        },
        {
            id: "startup",
            name: "Startup",
            category: "Business",
            description: "Dynamic design for entrepreneurs and startup roles",
            image: "🚀",
            color: "from-orange-500 to-red-600",
            popular: false,
            exampleData: {
                name: "Lisa Park",
                title: "Founder & CEO",
                email: "lisa.park@innovate.com",
                phone: "+1 (555) 234-5678",
                location: "Los Angeles, CA",
                summary: "Entrepreneurial leader with 10+ years experience building and scaling technology companies. Successfully raised $5M in funding and led teams of 50+ employees.",
                experience: [
                    {
                        company: "InnovateTech",
                        position: "Founder & CEO",
                        duration: "2018 - Present",
                        description: "Founded and scaled a technology startup from concept to 100,000+ users."
                    }
                ]
            }
        },
        {
            id: "elegant",
            name: "Elegant",
            category: "Professional",
            description: "Timeless and elegant design for any industry",
            image: "✨",
            color: "from-rose-500 to-pink-600",
            popular: true,
            exampleData: {
                name: "Robert Taylor",
                title: "Marketing Director",
                email: "robert.taylor@marketing.com",
                phone: "+1 (555) 876-5432",
                location: "Chicago, IL",
                summary: "Strategic marketing professional with 12+ years experience in brand development and digital marketing. Led campaigns that generated $50M+ in revenue.",
                experience: [
                    {
                        company: "Marketing Solutions",
                        position: "Marketing Director",
                        duration: "2019 - Present",
                        description: "Developed and executed comprehensive marketing strategies across multiple channels."
                    }
                ]
            }
        }
    ];

    const categories = ["All", "Professional", "Creative", "Minimal", "Technology", "Education", "Business"];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 py-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Resume Templates</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Choose from our collection of professionally designed templates. Each template is optimized for ATS systems and designed to help you stand out.
                    </p>
                </motion.div>

                {/* Categories Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {categories.map((category, index) => (
                        <motion.button
                            key={category}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${category === "All"
                                ? "bg-blue-600 text-white shadow-lg"
                                : "bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 border border-gray-200 shadow-sm"
                                }`}
                        >
                            {category}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Templates Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {templates.map((template, index) => (
                        <motion.div
                            key={template.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100"
                        >
                            {/* Template Preview */}
                            <div className={`h-48 bg-gradient-to-br ${template.color} flex items-center justify-center relative`}>
                                <div className="text-6xl">{template.image}</div>
                                {template.popular && (
                                    <div className="absolute top-4 right-4">
                                        <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-lg text-xs font-semibold shadow-sm">
                                            Popular
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Template Info */}
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
                                    <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-lg font-medium">
                                        {template.category}
                                    </span>
                                </div>
                                <p className="text-gray-600 text-sm mb-6 leading-relaxed">{template.description}</p>

                                <div className="flex space-x-3">
                                    <Link href={`/resume?template=${template.id}`}>
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
                                        >
                                            Use Template
                                        </motion.button>
                                    </Link>
                                    <Link href={`/template-preview/${template.id}`}>
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm font-medium"
                                        >
                                            Preview
                                        </motion.button>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="text-center mt-20"
                >
                    <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-10 text-white shadow-xl">
                        <h2 className="text-3xl font-bold mb-4">Can't Find the Perfect Template?</h2>
                        <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
                            Our AI can help you customize any template to match your style and industry requirements.
                        </p>
                        <Link href="/resume">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            >
                                Start Customizing
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>
            </div>

            <Footer />
        </div>
    );
} 
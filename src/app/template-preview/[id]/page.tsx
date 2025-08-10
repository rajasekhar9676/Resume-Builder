"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "../../../camponents/Navbar";
import Footer from "../../../camponents/Footer";

const templateExamples = {
    modern: {
        name: "Modern Professional",
        description: "Clean and modern design perfect for corporate roles",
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
                    description: "Led development of microservices architecture resulting in 40% performance improvement and 60% reduction in deployment time."
                }
            ],
            education: [
                {
                    school: "University of Technology",
                    degree: "Bachelor's Degree",
                    field: "Computer Science",
                    duration: "2015 - 2019"
                }
            ],
            skills: ["React", "TypeScript", "Node.js", "Python", "AWS", "Docker", "PostgreSQL", "Git"]
        }
    },
    creative: {
        name: "Creative Portfolio",
        description: "Bold and creative design for artists and designers",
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
            ],
            education: [
                {
                    school: "Design Institute",
                    degree: "Bachelor's Degree",
                    field: "Graphic Design",
                    duration: "2014 - 2018"
                }
            ],
            skills: ["Figma", "Sketch", "Adobe Creative Suite", "Prototyping", "User Research", "Design Systems"]
        }
    },
    minimal: {
        name: "Minimal Clean",
        description: "Simple and elegant design that focuses on content",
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
            ],
            education: [
                {
                    school: "Business University",
                    degree: "MBA",
                    field: "Business Administration",
                    duration: "2018 - "
                }
            ],
            skills: ["Product Strategy", "Agile", "Data Analysis", "User Research", "A/B Testing", "SQL"]
        }
    },
    executive: {
        name: "Executive",
        description: "Sophisticated design for senior-level positions",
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
            ],
            education: [
                {
                    school: "Stanford University",
                    degree: "Ph.D.",
                    field: "Computer Science",
                    duration: "2010 - 2015"
                }
            ],
            skills: ["Technology Strategy", "Team Leadership", "Digital Transformation", "Cloud Architecture", "Agile"]
        }
    },
    tech: {
        name: "Tech Savvy",
        description: "Modern design perfect for tech professionals",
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
            ],
            education: [
                {
                    school: "MIT",
                    degree: "Bachelor's Degree",
                    field: "Computer Science",
                    duration: "2015 - 2019"
                }
            ],
            skills: ["React", "Node.js", "TypeScript", "Python", "AWS", "Docker", "PostgreSQL", "Git"]
        }
    },
    academic: {
        name: "Academic",
        description: "Formal design suitable for academic positions",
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
            ],
            education: [
                {
                    school: "Harvard University",
                    degree: "Ph.D.",
                    field: "Computer Science",
                    duration: "2014 - 2018"
                }
            ],
            skills: ["Machine Learning", "Python", "TensorFlow", "PyTorch", "Computer Vision", "Research Methods"]
        }
    },
    startup: {
        name: "Startup",
        description: "Dynamic design for entrepreneurs and startup roles",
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
            ],
            education: [
                {
                    school: "Stanford University",
                    degree: "MBA",
                    field: "Business Administration",
                    duration: "2013 - 2015"
                }
            ],
            skills: ["Business Strategy", "Fundraising", "Team Leadership", "Product Management", "Market Analysis"]
        }
    },
    elegant: {
        name: "Elegant",
        description: "Timeless and elegant design for any industry",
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
            ],
            education: [
                {
                    school: "Northwestern University",
                    degree: "Master's Degree",
                    field: "Marketing",
                    duration: "2014 - 2016"
                }
            ],
            skills: ["Brand Strategy", "Digital Marketing", "Campaign Management", "Data Analysis", "Social Media"]
        }
    }
};

export default function TemplatePreview() {
    const params = useParams();
    const templateId = params.id as string;
    const template = templateExamples[templateId as keyof typeof templateExamples];

    if (!template) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />
                <div className="max-w-4xl mx-auto px-6 py-16 text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Template Not Found</h1>
                    <p className="text-gray-600 mb-8">The template you're looking for doesn't exist.</p>
                    <Link href="/templates">
                        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                            Back to Templates
                        </button>
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    const renderTemplatePreview = () => {
        const data = template.exampleData;

        switch (templateId) {
            case "modern":
                return (
                    <div className="font-sans text-gray-900 bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl shadow-inner">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b-2 border-blue-300 pb-4 mb-6">
                            <div>
                                <h1 className="text-4xl font-extrabold text-blue-700">{data.name}</h1>
                                <div className="text-sm text-blue-600">{data.email} | {data.phone}</div>
                            </div>
                            <div className="text-right text-blue-700 font-medium">{data.location}</div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h2 className="text-blue-700 font-bold uppercase text-xs mb-2 tracking-wider">Summary</h2>
                                <p className="mb-6">{data.summary}</p>
                                <h2 className="text-blue-700 font-bold uppercase text-xs mb-2 tracking-wider">Experience</h2>
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="mb-4">
                                        <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                        <div className="text-xs text-blue-600 mb-1">{exp.duration}</div>
                                        <div className="text-sm">{exp.description}</div>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <h2 className="text-indigo-700 font-bold uppercase text-xs mb-2 tracking-wider">Education</h2>
                                {data.education.map((edu, i) => (
                                    <div key={i} className="mb-4">
                                        <div className="font-semibold">{edu.degree}  {edu.field}</div>
                                        <div className="text-xs text-indigo-600">{edu.school} ({edu.duration})</div>
                                    </div>
                                ))}
                                <h2 className="text-indigo-700 font-bold uppercase text-xs mb-2 tracking-wider">Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {data.skills.map((skill, i) => (
                                        <span key={i} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-lg text-xs">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case "creative":
                return (
                    <div className="font-sans text-gray-900 bg-gradient-to-br from-pink-50 to-purple-50 p-8 rounded-xl shadow-inner">
                        <div className="flex flex-col md:flex-row max-w-full gap-8">
                            <div className="md:w-1/3 md:pr-6 mb-6 md:mb-0">
                                <div className="text-center md:text-left">
                                    <h1 className="text-3xl font-extrabold text-pink-700 mb-2">{data.name}</h1>
                                    <div className="text-sm text-pink-600 mb-1">{data.email}</div>
                                    <div className="text-sm text-pink-600 mb-1">{data.phone}</div>
                                    <div className="text-sm text-pink-600 mb-6">{data.location}</div>
                                </div>
                                <h2 className="text-pink-700 font-bold uppercase text-xs mb-2 tracking-wider">Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {data.skills.map((skill, i) => (
                                        <span key={i} className="bg-pink-200 text-pink-900 px-3 py-1 rounded-lg text-xs">{skill}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="md:w-2/3">
                                <h2 className="text-purple-700 font-bold uppercase text-xs mb-2 tracking-wider">Summary</h2>
                                <p className="mb-6">{data.summary}</p>
                                <h2 className="text-purple-700 font-bold uppercase text-xs mb-2 tracking-wider">Experience</h2>
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="mb-4">
                                        <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                        <div className="text-xs text-purple-600 mb-1">{exp.duration}</div>
                                        <div className="text-sm">{exp.description}</div>
                                    </div>
                                ))}
                                <h2 className="text-purple-700 font-bold uppercase text-xs mb-2 tracking-wider">Education</h2>
                                {data.education.map((edu, i) => (
                                    <div key={i} className="mb-4">
                                        <div className="font-semibold">{edu.degree}  {edu.field}</div>
                                        <div className="text-xs text-purple-600">{edu.school} ({edu.duration})</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            case "minimal":
                return (
                    <div className="font-mono text-gray-800 bg-white border border-gray-200 p-8 rounded-xl">
                        <div className="mb-6 border-b pb-4">
                            <h1 className="text-3xl font-bold tracking-tight">{data.name}</h1>
                            <div className="text-xs text-gray-500 mt-1">{data.email} | {data.phone} | {data.location}</div>
                        </div>
                        <div className="mb-6">
                            <h2 className="text-xs font-bold uppercase mb-2 text-gray-400">Summary</h2>
                            <p>{data.summary}</p>
                        </div>
                        <div className="mb-6">
                            <h2 className="text-xs font-bold uppercase mb-2 text-gray-400">Experience</h2>
                            {data.experience.map((exp, i) => (
                                <div key={i} className="mb-4">
                                    <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                    <div className="text-xs text-gray-400 mb-1">{exp.duration}</div>
                                    <div className="text-sm">{exp.description}</div>
                                </div>
                            ))}
                        </div>
                        <div className="mb-6">
                            <h2 className="text-xs font-bold uppercase mb-2 text-gray-400">Education</h2>
                            {data.education.map((edu, i) => (
                                <div key={i} className="mb-2">
                                    <div className="font-semibold">{edu.degree}  {edu.field}</div>
                                    <div className="text-xs text-gray-400">{edu.school} ({edu.duration})</div>
                                </div>
                            ))}
                        </div>
                        <div>
                            <h2 className="text-xs font-bold uppercase mb-2 text-gray-400">Skills</h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-xs">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            case "executive":
                return (
                    <div className="font-serif text-gray-900 bg-gradient-to-br from-yellow-50 to-gray-100 p-8 rounded-xl shadow-lg border-2 border-yellow-200">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b-2 border-yellow-400 pb-4 mb-6">
                            <div>
                                <h1 className="text-4xl font-extrabold text-yellow-700 tracking-tight">{data.name}</h1>
                                <div className="text-sm text-yellow-700">{data.email} | {data.phone}</div>
                            </div>
                            <div className="text-right text-yellow-700 font-medium">{data.location}</div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h2 className="text-yellow-700 font-bold uppercase text-xs mb-2 tracking-wider">Summary</h2>
                                <p className="mb-6">{data.summary}</p>
                                <h2 className="text-yellow-700 font-bold uppercase text-xs mb-2 tracking-wider">Experience</h2>
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="mb-4">
                                        <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                        <div className="text-xs text-yellow-600 mb-1">{exp.duration}</div>
                                        <div className="text-sm">{exp.description}</div>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <h2 className="text-yellow-700 font-bold uppercase text-xs mb-2 tracking-wider">Education</h2>
                                {data.education.map((edu, i) => (
                                    <div key={i} className="mb-4">
                                        <div className="font-semibold">{edu.degree}  {edu.field}</div>
                                        <div className="text-xs text-yellow-600">{edu.school} ({edu.duration})</div>
                                    </div>
                                ))}
                                <h2 className="text-yellow-700 font-bold uppercase text-xs mb-2 tracking-wider">Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {data.skills.map((skill, i) => (
                                        <span key={i} className="bg-yellow-200 text-yellow-900 px-3 py-1 rounded-lg text-xs">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case "tech":
                return (
                    <div className="font-sans text-gray-900 bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl shadow-inner">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b-2 border-green-300 pb-4 mb-6">
                            <div>
                                <h1 className="text-4xl font-extrabold text-green-700">{data.name}</h1>
                                <div className="text-sm text-green-600">{data.email} | {data.phone}</div>
                            </div>
                            <div className="text-right text-green-700 font-medium">{data.location}</div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h2 className="text-green-700 font-bold uppercase text-xs mb-2 tracking-wider">Summary</h2>
                                <p className="mb-6">{data.summary}</p>
                                <h2 className="text-green-700 font-bold uppercase text-xs mb-2 tracking-wider">Experience</h2>
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="mb-4">
                                        <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                        <div className="text-xs text-green-600 mb-1">{exp.duration}</div>
                                        <div className="text-sm">{exp.description}</div>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <h2 className="text-emerald-700 font-bold uppercase text-xs mb-2 tracking-wider">Education</h2>
                                {data.education.map((edu, i) => (
                                    <div key={i} className="mb-4">
                                        <div className="font-semibold">{edu.degree}  {edu.field}</div>
                                        <div className="text-xs text-emerald-600">{edu.school} ({edu.duration})</div>
                                    </div>
                                ))}
                                <h2 className="text-emerald-700 font-bold uppercase text-xs mb-2 tracking-wider">Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {data.skills.map((skill, i) => (
                                        <span key={i} className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-lg text-xs">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case "academic":
                return (
                    <div className="font-serif text-gray-900 bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-xl shadow-inner">
                        <div className="text-center mb-8 border-b-2 border-indigo-300 pb-6">
                            <h1 className="text-4xl font-extrabold text-indigo-700 tracking-wide">{data.name}</h1>
                            <div className="text-sm text-indigo-600 mt-2">{data.email} | {data.phone} | {data.location}</div>
                        </div>
                        <div className="mb-6">
                            <h2 className="text-indigo-700 font-bold uppercase text-xs mb-2 tracking-wider">Summary</h2>
                            <p>{data.summary}</p>
                        </div>
                        <div className="mb-6">
                            <h2 className="text-indigo-700 font-bold uppercase text-xs mb-2 tracking-wider">Experience</h2>
                            {data.experience.map((exp, i) => (
                                <div key={i} className="mb-4">
                                    <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                    <div className="text-xs text-indigo-600 mb-1">{exp.duration}</div>
                                    <div className="text-sm">{exp.description}</div>
                                </div>
                            ))}
                        </div>
                        <div className="mb-6">
                            <h2 className="text-indigo-700 font-bold uppercase text-xs mb-2 tracking-wider">Education</h2>
                            {data.education.map((edu, i) => (
                                <div key={i} className="mb-4">
                                    <div className="font-semibold">{edu.degree}  {edu.field}</div>
                                    <div className="text-xs text-indigo-600">{edu.school} ({edu.duration})</div>
                                </div>
                            ))}
                        </div>
                        <div>
                            <h2 className="text-indigo-700 font-bold uppercase text-xs mb-2 tracking-wider">Skills</h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-lg text-xs">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            case "startup":
                return (
                    <div className="font-sans text-gray-900 bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-xl shadow-inner">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b-2 border-orange-300 pb-4 mb-6">
                            <div>
                                <h1 className="text-4xl font-extrabold text-orange-700">{data.name}</h1>
                                <div className="text-sm text-orange-600">{data.email} | {data.phone}</div>
                            </div>
                            <div className="text-right text-orange-700 font-medium">{data.location}</div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h2 className="text-orange-700 font-bold uppercase text-xs mb-2 tracking-wider">Summary</h2>
                                <p className="mb-6">{data.summary}</p>
                                <h2 className="text-orange-700 font-bold uppercase text-xs mb-2 tracking-wider">Experience</h2>
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="mb-4">
                                        <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                        <div className="text-xs text-orange-600 mb-1">{exp.duration}</div>
                                        <div className="text-sm">{exp.description}</div>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <h2 className="text-red-700 font-bold uppercase text-xs mb-2 tracking-wider">Education</h2>
                                {data.education.map((edu, i) => (
                                    <div key={i} className="mb-4">
                                        <div className="font-semibold">{edu.degree}  {edu.field}</div>
                                        <div className="text-xs text-red-600">{edu.school} ({edu.duration})</div>
                                    </div>
                                ))}
                                <h2 className="text-red-700 font-bold uppercase text-xs mb-2 tracking-wider">Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {data.skills.map((skill, i) => (
                                        <span key={i} className="bg-red-100 text-red-800 px-3 py-1 rounded-lg text-xs">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case "elegant":
                return (
                    <div className="font-serif text-gray-900 bg-gradient-to-br from-rose-50 to-pink-50 p-8 rounded-xl shadow-inner">
                        <div className="text-center mb-8 border-b-2 border-rose-300 pb-6">
                            <h1 className="text-4xl font-extrabold text-rose-700 tracking-wide">{data.name}</h1>
                            <div className="text-sm text-rose-600 mt-2">{data.email} | {data.phone} | {data.location}</div>
                        </div>
                        <div className="mb-6">
                            <h2 className="text-rose-700 font-bold uppercase text-xs mb-2 tracking-wider">Summary</h2>
                            <p>{data.summary}</p>
                        </div>
                        <div className="mb-6">
                            <h2 className="text-rose-700 font-bold uppercase text-xs mb-2 tracking-wider">Experience</h2>
                            {data.experience.map((exp, i) => (
                                <div key={i} className="mb-4">
                                    <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                    <div className="text-xs text-rose-600 mb-1">{exp.duration}</div>
                                    <div className="text-sm">{exp.description}</div>
                                </div>
                            ))}
                        </div>
                        <div className="mb-6">
                            <h2 className="text-rose-700 font-bold uppercase text-xs mb-2 tracking-wider">Education</h2>
                            {data.education.map((edu, i) => (
                                <div key={i} className="mb-4">
                                    <div className="font-semibold">{edu.degree}  {edu.field}</div>
                                    <div className="text-xs text-rose-600">{edu.school} ({edu.duration})</div>
                                </div>
                            ))}
                        </div>
                        <div>
                            <h2 className="text-rose-700 font-bold uppercase text-xs mb-2 tracking-wider">Skills</h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="bg-rose-100 text-rose-800 px-3 py-1 rounded-lg text-xs">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 py-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8"
                >
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">{template.name} Template</h1>
                    <p className="text-xl text-gray-600">{template.description}</p>
                </motion.div>

                <div className="flex justify-center mb-8">
                    <div className="flex space-x-4">
                        <Link href="/templates">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
                            >
                                ← Back to Templates
                            </motion.button>
                        </Link>
                        <Link href={`/resume?template=${templateId}`}>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                            >
                                Use This Template
                            </motion.button>
                        </Link>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto"
                >
                    <div className="mb-6">
                        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Template Preview</h2>
                        <p className="text-gray-600">This is how your resume will look with the {template.name} template.</p>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-6 bg-white">
                        {renderTemplatePreview()}
                    </div>
                </motion.div>
            </div>

            <Footer />
        </div>
    );
} 
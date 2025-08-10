"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import Navbar from "../../camponents/Navbar";
import Footer from "../../camponents/Footer";
import AISuggestions from "../../camponents/AISuggestions";
import { ToastContainer } from "../../camponents/Toast";

interface ResumeData {
    personalInfo: {
        name: string;
        email: string;
        phone: string;
        location: string;
        summary: string;
    };
    experience: Array<{
        id: string;
        company: string;
        position: string;
        startDate: string;
        endDate: string;
        description: string;
    }>;
    education: Array<{
        id: string;
        school: string;
        degree: string;
        field: string;
        startDate: string;
        endDate: string;
    }>;
    skills: string[];
    projects: Array<{
        id: string;
        title: string;
        description: string;
        link: string;
    }>;
    achievements: Array<{
        id: string;
        title: string;
        description: string;
    }>;
    certificates: Array<{
        id: string;
        title: string;
        issuer: string;
        date: string;
    }>;
}

const TEMPLATES = [
    { name: "Basic", isPremium: false },
    { name: "Modern", isPremium: false },
    { name: "Minimal", isPremium: false },
    { name: "Elegant", isPremium: false },
    { name: "Simple", isPremium: false },
    { name: "Professional", isPremium: true },
    { name: "Creative", isPremium: true },
    { name: "Executive", isPremium: true },
];

export default function ResumeBuilder() {
    const searchParams = useSearchParams();
    const templateParam = searchParams.get('template');

    const [resumeData, setResumeData] = useState<ResumeData>({
        personalInfo: {
            name: "John Doe",
            email: "john.doe@example.com",
            phone: "+1 (555) 123-4567",
            location: "San Francisco, CA",
            summary: "Experienced software developer with 5+ years in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of delivering scalable solutions and leading development teams."
        },
        experience: [
            {
                id: "1",
                company: "TechCorp Inc.",
                position: "Senior Software Engineer",
                startDate: "Jan 2022",
                endDate: "Present",
                description: "Led development of microservices architecture resulting in 40% performance improvement and 60% reduction in deployment time. Mentored junior developers and conducted code reviews."
            },
            {
                id: "2",
                company: "StartupXYZ",
                position: "Full Stack Developer",
                startDate: "Mar ",
                endDate: "Dec 2021",
                description: "Built and maintained web applications using React, Node.js, and PostgreSQL. Implemented CI/CD pipelines and automated testing procedures."
            }
        ],
        education: [
            {
                id: "1",
                school: "University of Technology",
                degree: "Bachelor's Degree",
                field: "Computer Science",
                startDate: "2016",
                endDate: ""
            }
        ],
        skills: ["React", "TypeScript", "Node.js", "Python", "AWS", "Docker", "PostgreSQL", "Git"],
        projects: [
            {
                id: "1",
                title: "AI Resume Builder",
                description: "Built a full-stack AI-powered resume builder using Next.js, TypeScript, and Prisma.",
                link: "https://github.com/example/ai-resume-builder"
            }
        ],
        achievements: [
            {
                id: "1",
                title: "Employee of the Year",
                description: "Awarded Employee of the Year at TechCorp Inc. for outstanding performance."
            }
        ],
        certificates: [
            {
                id: "1",
                title: "AWS Certified Solutions Architect",
                issuer: "Amazon Web Services",
                date: "2023-01"
            }
        ]
    });

    const [activeSection, setActiveSection] = useState("personal");
    const [skillInput, setSkillInput] = useState("");
    const [isDownloading, setIsDownloading] = useState(false);
    const resumeRef = useRef<HTMLDivElement>(null);
    const [selectedTemplate, setSelectedTemplate] = useState("Basic");

    // Set template from URL parameter
    useEffect(() => {
        if (templateParam) {
            const templateMap: { [key: string]: string } = {
                'modern': 'Modern',
                'creative': 'Creative',
                'minimal': 'Minimal',
                'executive': 'Executive',
                'tech': 'Tech Savvy',
                'academic': 'Academic',
                'startup': 'Startup',
                'elegant': 'Elegant'
            };
            const templateName = templateMap[templateParam] || 'Basic';
            setSelectedTemplate(templateName);
        }
    }, [templateParam]);

    const addExperience = () => {
        setResumeData(prev => ({
            ...prev,
            experience: [...prev.experience, {
                id: Date.now().toString(),
                company: "",
                position: "",
                startDate: "",
                endDate: "",
                description: ""
            }]
        }));
    };

    const addEducation = () => {
        setResumeData(prev => ({
            ...prev,
            education: [...prev.education, {
                id: Date.now().toString(),
                school: "",
                degree: "",
                field: "",
                startDate: "",
                endDate: ""
            }]
        }));
    };

    const addSkill = () => {
        if (skillInput.trim()) {
            setResumeData(prev => ({
                ...prev,
                skills: [...prev.skills, skillInput.trim()]
            }));
            setSkillInput("");
        }
    };

    const removeSkill = (index: number) => {
        setResumeData(prev => ({
            ...prev,
            skills: prev.skills.filter((_, i) => i !== index)
        }));
    };

    const updateExperience = (id: string, field: string, value: string) => {
        setResumeData(prev => ({
            ...prev,
            experience: prev.experience.map(exp =>
                exp.id === id ? { ...exp, [field]: value } : exp
            )
        }));
    };

    const updateEducation = (id: string, field: string, value: string) => {
        setResumeData(prev => ({
            ...prev,
            education: prev.education.map(edu =>
                edu.id === id ? { ...edu, [field]: value } : edu
            )
        }));
    };

    const removeExperience = (id: string) => {
        setResumeData(prev => ({
            ...prev,
            experience: prev.experience.filter(exp => exp.id !== id)
        }));
    };

    const removeEducation = (id: string) => {
        setResumeData(prev => ({
            ...prev,
            education: prev.education.filter(edu => edu.id !== id)
        }));
    };

    const downloadPDF = async () => {
        setIsDownloading(true);
        try {
            const response = await fetch("/api/generate-pdf", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...resumeData,
                    template: selectedTemplate
                }),
            });
            if (!response.ok) throw new Error("Failed to generate PDF");
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download =
                (resumeData.personalInfo.name
                    ? `${resumeData.personalInfo.name.replace(/\s+/g, "_")}_${selectedTemplate}_Resume.pdf`
                    : `${selectedTemplate}_Resume.pdf`);
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error generating PDF:", error);
            alert("Failed to generate PDF. Please try again.");
        } finally {
            setIsDownloading(false);
        }
    };

    const clearAllData = () => {
        if (window.confirm("Are you sure you want to clear all data? This action cannot be undone.")) {
            setResumeData({
                personalInfo: {
                    name: "",
                    email: "",
                    phone: "",
                    location: "",
                    summary: ""
                },
                experience: [],
                education: [],
                skills: [],
                projects: [],
                achievements: [],
                certificates: []
            });
        }
    };

    const sections = [
        { id: "personal", name: "Personal Info", icon: "👤" },
        { id: "experience", name: "Experience", icon: "💼" },
        { id: "education", name: "Education", icon: "🎓" },
        { id: "skills", name: "Skills", icon: "⚡" },
        { id: "projects", name: "Projects", icon: "🚀" },
        { id: "achievements", name: "Achievements", icon: "🏆" },
        { id: "certificates", name: "Certificates", icon: "📜" }
    ];

    // Sidebar Navigation
    const SidebarNav = () => (
        <div className="flex flex-col space-y-2 bg-gray-100 p-4 rounded-xl sticky top-8 min-w-[180px]">
            {sections.map((section) => (
                <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center space-x-2 py-2 px-4 rounded-lg transition-all duration-200 text-left ${activeSection === section.id
                        ? "bg-white shadow-sm text-blue-600"
                        : "text-gray-600 hover:text-gray-900"
                        }`}
                >
                    <span>{section.icon}</span>
                    <span>{section.name}</span>
                </button>
            ))}
        </div>
    );

    // Render only the active section
    const renderActiveSection = () => {
        switch (activeSection) {
            case "personal":
                return (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                    >
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                            <input
                                type="text"
                                value={resumeData.personalInfo.name}
                                onChange={(e) => setResumeData(prev => ({
                                    ...prev,
                                    personalInfo: { ...prev.personalInfo, name: e.target.value }
                                }))}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="John Doe"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input
                                type="email"
                                value={resumeData.personalInfo.email}
                                onChange={(e) => setResumeData(prev => ({
                                    ...prev,
                                    personalInfo: { ...prev.personalInfo, email: e.target.value }
                                }))}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="john@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                            <input
                                type="tel"
                                value={resumeData.personalInfo.phone}
                                onChange={(e) => setResumeData(prev => ({
                                    ...prev,
                                    personalInfo: { ...prev.personalInfo, phone: e.target.value }
                                }))}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="+1 (555) 123-4567"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                            <input
                                type="text"
                                value={resumeData.personalInfo.location}
                                onChange={(e) => setResumeData(prev => ({
                                    ...prev,
                                    personalInfo: { ...prev.personalInfo, location: e.target.value }
                                }))}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="San Francisco, CA"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Professional Summary</label>
                            <textarea
                                value={resumeData.personalInfo.summary}
                                onChange={(e) => setResumeData(prev => ({
                                    ...prev,
                                    personalInfo: { ...prev.personalInfo, summary: e.target.value }
                                }))}
                                rows={4}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Experienced software developer with 5+ years..."
                            />
                        </div>
                    </motion.div>
                );
            case "experience":
                return (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                    >
                        {resumeData.experience.map((exp, index) => (
                            <div key={exp.id} className="border border-gray-200 rounded-lg p-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-medium">Experience {index + 1}</h3>
                                    <button
                                        onClick={() => removeExperience(exp.id)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        Remove
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        value={exp.company}
                                        onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                                        placeholder="Company Name"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                    <input
                                        type="text"
                                        value={exp.position}
                                        onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                                        placeholder="Job Title"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                    <input
                                        type="text"
                                        value={exp.startDate}
                                        onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                                        placeholder="Start Date (e.g., Jan 2020)"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                    <input
                                        type="text"
                                        value={exp.endDate}
                                        onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                                        placeholder="End Date (e.g., Present)"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <textarea
                                    value={exp.description}
                                    onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                                    placeholder="Describe your responsibilities and achievements..."
                                    rows={3}
                                    className="w-full mt-4 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        ))}
                        <button
                            onClick={addExperience}
                            className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors"
                        >
                            + Add Experience
                        </button>
                    </motion.div>
                );
            case "education":
                return (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                    >
                        {resumeData.education.map((edu, index) => (
                            <div key={edu.id} className="border border-gray-200 rounded-lg p-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-medium">Education {index + 1}</h3>
                                    <button
                                        onClick={() => removeEducation(edu.id)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        Remove
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        value={edu.school}
                                        onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                                        placeholder="School/University"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                    <input
                                        type="text"
                                        value={edu.degree}
                                        onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                                        placeholder="Degree (e.g., Bachelor's)"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                    <input
                                        type="text"
                                        value={edu.field}
                                        onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                                        placeholder="Field of Study"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                    <input
                                        type="text"
                                        value={edu.startDate}
                                        onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                                        placeholder="Start Date"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                        ))}
                        <button
                            onClick={addEducation}
                            className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors"
                        >
                            + Add Education
                        </button>
                    </motion.div>
                );
            case "skills":
                return (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                    >
                        <div className="flex space-x-2">
                            <input
                                type="text"
                                value={skillInput}
                                onChange={(e) => setSkillInput(e.target.value)}
                                onKeyPress={(e) => e.key === "Enter" && addSkill()}
                                placeholder="Add a skill"
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                onClick={addSkill}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                            >
                                Add
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {resumeData.skills.map((skill, index) => (
                                <span
                                    key={index}
                                    className="inline-flex items-center px-3 py-1 rounded-lg text-sm bg-blue-100 text-blue-800"
                                >
                                    {skill}
                                    <button
                                        onClick={() => removeSkill(index)}
                                        className="ml-2 text-blue-600 hover:text-blue-800"
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                    </motion.div>
                );
            case "projects":
                return (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                    >
                        {resumeData.projects.map((project, index) => (
                            <div key={project.id} className="border border-gray-200 rounded-lg p-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-medium">Project {index + 1}</h3>
                                    <button
                                        onClick={() => {
                                            const newProjects = resumeData.projects.filter(p => p.id !== project.id);
                                            setResumeData(prev => ({ ...prev, projects: newProjects }));
                                        }}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        Remove
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        value={project.title}
                                        onChange={(e) => {
                                            const newProjects = resumeData.projects.map(p =>
                                                p.id === project.id ? { ...p, title: e.target.value } : p
                                            );
                                            setResumeData(prev => ({ ...prev, projects: newProjects }));
                                        }}
                                        placeholder="Project Title"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                    <input
                                        type="text"
                                        value={project.link}
                                        onChange={(e) => {
                                            const newProjects = resumeData.projects.map(p =>
                                                p.id === project.id ? { ...p, link: e.target.value } : p
                                            );
                                            setResumeData(prev => ({ ...prev, projects: newProjects }));
                                        }}
                                        placeholder="Project Link (e.g., https://example.com)"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <textarea
                                    value={project.description}
                                    onChange={(e) => {
                                        const newProjects = resumeData.projects.map(p =>
                                            p.id === project.id ? { ...p, description: e.target.value } : p
                                        );
                                        setResumeData(prev => ({ ...prev, projects: newProjects }));
                                    }}
                                    placeholder="Describe your project..."
                                    rows={3}
                                    className="w-full mt-4 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        ))}
                        <button
                            onClick={() => setResumeData(prev => ({ ...prev, projects: [...prev.projects, { id: Date.now().toString(), title: "", description: "", link: "" }] }))}
                            className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors"
                        >
                            + Add Project
                        </button>
                    </motion.div>
                );
            case "achievements":
                return (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                    >
                        {resumeData.achievements.map((achievement, index) => (
                            <div key={achievement.id} className="border border-gray-200 rounded-lg p-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-medium">Achievement {index + 1}</h3>
                                    <button
                                        onClick={() => {
                                            const newAchievements = resumeData.achievements.filter(a => a.id !== achievement.id);
                                            setResumeData(prev => ({ ...prev, achievements: newAchievements }));
                                        }}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        Remove
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        value={achievement.title}
                                        onChange={(e) => {
                                            const newAchievements = resumeData.achievements.map(a =>
                                                a.id === achievement.id ? { ...a, title: e.target.value } : a
                                            );
                                            setResumeData(prev => ({ ...prev, achievements: newAchievements }));
                                        }}
                                        placeholder="Achievement Title"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <textarea
                                    value={achievement.description}
                                    onChange={(e) => {
                                        const newAchievements = resumeData.achievements.map(a =>
                                            a.id === achievement.id ? { ...a, description: e.target.value } : a
                                        );
                                        setResumeData(prev => ({ ...prev, achievements: newAchievements }));
                                    }}
                                    placeholder="Describe your achievement..."
                                    rows={3}
                                    className="w-full mt-4 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        ))}
                        <button
                            onClick={() => setResumeData(prev => ({ ...prev, achievements: [...prev.achievements, { id: Date.now().toString(), title: "", description: "" }] }))}
                            className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors"
                        >
                            + Add Achievement
                        </button>
                    </motion.div>
                );
            case "certificates":
                return (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                    >
                        {resumeData.certificates.map((certificate, index) => (
                            <div key={certificate.id} className="border border-gray-200 rounded-lg p-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-medium">Certificate {index + 1}</h3>
                                    <button
                                        onClick={() => {
                                            const newCertificates = resumeData.certificates.filter(c => c.id !== certificate.id);
                                            setResumeData(prev => ({ ...prev, certificates: newCertificates }));
                                        }}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        Remove
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        value={certificate.title}
                                        onChange={(e) => {
                                            const newCertificates = resumeData.certificates.map(c =>
                                                c.id === certificate.id ? { ...c, title: e.target.value } : c
                                            );
                                            setResumeData(prev => ({ ...prev, certificates: newCertificates }));
                                        }}
                                        placeholder="Certificate Title"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                    <input
                                        type="text"
                                        value={certificate.issuer}
                                        onChange={(e) => {
                                            const newCertificates = resumeData.certificates.map(c =>
                                                c.id === certificate.id ? { ...c, issuer: e.target.value } : c
                                            );
                                            setResumeData(prev => ({ ...prev, certificates: newCertificates }));
                                        }}
                                        placeholder="Issuer"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                    <input
                                        type="text"
                                        value={certificate.date}
                                        onChange={(e) => {
                                            const newCertificates = resumeData.certificates.map(c =>
                                                c.id === certificate.id ? { ...c, date: e.target.value } : c
                                            );
                                            setResumeData(prev => ({ ...prev, certificates: newCertificates }));
                                        }}
                                        placeholder="Date (e.g., 2023-01)"
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                        ))}
                        <button
                            onClick={() => setResumeData(prev => ({ ...prev, certificates: [...prev.certificates, { id: Date.now().toString(), title: "", issuer: "", date: "" }] }))}
                            className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors"
                        >
                            + Add Certificate
                        </button>
                    </motion.div>
                );
            default:
                return null;
        }
    };

    // Template Switcher with Clean Professional Design
    const TemplateSwitcher = () => (
        <div className="mb-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {TEMPLATES.map((template) => (
                    <button
                        key={template.name}
                        onClick={() => setSelectedTemplate(template.name)}
                        className={`p-4 rounded-lg border-2 transition-all duration-200 ${selectedTemplate === template.name
                            ? "border-blue-500 bg-blue-50 shadow-md"
                            : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                            }`}
                    >
                        <div className="text-center">
                            <div className="w-full h-12 mb-2 flex items-center justify-center rounded border border-gray-100 bg-white">
                                {template.name === "Basic" && (
                                    <div className="text-center">
                                        <div className="font-sans font-bold text-gray-800 text-sm">John Doe</div>
                                        <div className="font-sans text-gray-600 text-xs">Software Engineer</div>
                                    </div>
                                )}
                                {template.name === "Modern" && (
                                    <div className="text-center">
                                        <div className="font-sans font-bold text-blue-700 text-sm">Sarah Johnson</div>
                                        <div className="font-sans text-blue-600 text-xs">Senior Engineer</div>
                                    </div>
                                )}
                                {template.name === "Minimal" && (
                                    <div className="text-center">
                                        <div className="font-mono font-bold text-gray-800 text-sm">Michael Brown</div>
                                        <div className="font-mono text-gray-600 text-xs">Product Manager</div>
                                    </div>
                                )}
                                {template.name === "Elegant" && (
                                    <div className="text-center">
                                        <div className="font-serif font-bold text-rose-700 text-sm">Robert Taylor</div>
                                        <div className="font-serif text-rose-600 text-xs">Marketing Director</div>
                                    </div>
                                )}
                                {template.name === "Simple" && (
                                    <div className="text-center">
                                        <div className="font-sans font-bold text-gray-800 text-sm">Alex Chen</div>
                                        <div className="font-sans text-gray-600 text-xs">UI/UX Designer</div>
                                    </div>
                                )}
                                {template.name === "Professional" && (
                                    <div className="text-center">
                                        <div className="font-serif font-bold text-yellow-700 text-sm">Dr. Emily Rodriguez</div>
                                        <div className="font-serif text-yellow-600 text-xs">Chief Technology Officer</div>
                                    </div>
                                )}
                                {template.name === "Creative" && (
                                    <div className="text-center">
                                        <div className="font-sans font-bold text-pink-700 text-sm">Alex Chen</div>
                                        <div className="font-sans text-pink-600 text-xs">UI/UX Designer</div>
                                    </div>
                                )}
                                {template.name === "Executive" && (
                                    <div className="text-center">
                                        <div className="font-serif font-bold text-yellow-700 text-sm">Dr. Emily Rodriguez</div>
                                        <div className="font-serif text-yellow-600 text-xs">Chief Technology Officer</div>
                                    </div>
                                )}
                            </div>
                            <div className="text-sm font-medium text-gray-700">{template.name}</div>
                            {template.isPremium && (
                                <div className="text-xs text-yellow-600 mt-1">⭐ Premium</div>
                            )}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );

    // Resume Preview Layouts
    function ResumePreview() {
        switch (selectedTemplate) {
            case "Basic":
                return (
                    <div className="font-sans text-gray-900">
                        {/* Basic: Clean, simple, left-aligned */}
                        <div className="border-b pb-2 mb-4">
                            <h1 className="text-3xl font-bold">{resumeData.personalInfo.name || "Your Name"}</h1>
                            <div className="text-sm text-gray-600">{resumeData.personalInfo.email} | {resumeData.personalInfo.phone} | {resumeData.personalInfo.location}</div>
                        </div>
                        {resumeData.personalInfo.summary && (
                            <div className="mb-4">
                                <h2 className="text-lg font-semibold mb-1">Summary</h2>
                                <p>{resumeData.personalInfo.summary}</p>
                            </div>
                        )}
                        {resumeData.experience.length > 0 && (
                            <div className="mb-4">
                                <h2 className="text-lg font-semibold mb-1">Experience</h2>
                                {resumeData.experience.map((exp) => (
                                    <div key={exp.id} className="mb-2">
                                        <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                        <div className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</div>
                                        <div className="text-sm">{exp.description}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.education.length > 0 && (
                            <div className="mb-4">
                                <h2 className="text-lg font-semibold mb-1">Education</h2>
                                {resumeData.education.map((edu) => (
                                    <div key={edu.id} className="mb-2">
                                        <div className="font-semibold">{edu.degree} in {edu.field}</div>
                                        <div className="text-xs text-gray-500">{edu.school} ({edu.startDate} - {edu.endDate})</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.skills.length > 0 && (
                            <div>
                                <h2 className="text-lg font-semibold mb-1">Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {resumeData.skills.map((skill, i) => (
                                        <span key={i} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                        {resumeData.projects.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-lg font-semibold mb-1">Projects</h2>
                                {resumeData.projects.map((project) => (
                                    <div key={project.id} className="mb-2">
                                        <div className="font-semibold">{project.title}</div>
                                        <div className="text-xs text-gray-500">{project.description}</div>
                                        {project.link && (
                                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-xs">
                                                View Project
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.achievements.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-lg font-semibold mb-1">Achievements</h2>
                                {resumeData.achievements.map((achievement) => (
                                    <div key={achievement.id} className="mb-2">
                                        <div className="font-semibold">{achievement.title}</div>
                                        <div className="text-xs text-gray-500">{achievement.description}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.certificates.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-lg font-semibold mb-1">Certificates</h2>
                                {resumeData.certificates.map((certificate) => (
                                    <div key={certificate.id} className="mb-2">
                                        <div className="font-semibold">{certificate.title}</div>
                                        <div className="text-xs text-gray-500">Issued by {certificate.issuer} on {certificate.date}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            case "Modern":
                return (
                    <div className="font-sans text-gray-900 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl shadow-inner">
                        {/* Modern: Bold headings, color highlights, two-column */}
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b pb-2 mb-4">
                            <div>
                                <h1 className="text-4xl font-extrabold text-blue-700">{resumeData.personalInfo.name || "Your Name"}</h1>
                                <div className="text-sm text-gray-600">{resumeData.personalInfo.email} | {resumeData.personalInfo.phone}</div>
                            </div>
                            <div className="text-right text-sm text-indigo-700 font-medium">{resumeData.personalInfo.location}</div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                {resumeData.personalInfo.summary && (
                                    <div className="mb-4">
                                        <h2 className="text-blue-700 font-bold uppercase text-xs mb-1 tracking-wider">Summary</h2>
                                        <p>{resumeData.personalInfo.summary}</p>
                                    </div>
                                )}
                                {resumeData.experience.length > 0 && (
                                    <div className="mb-4">
                                        <h2 className="text-blue-700 font-bold uppercase text-xs mb-1 tracking-wider">Experience</h2>
                                        {resumeData.experience.map((exp) => (
                                            <div key={exp.id} className="mb-2">
                                                <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                                <div className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</div>
                                                <div className="text-sm">{exp.description}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div>
                                {resumeData.education.length > 0 && (
                                    <div className="mb-4">
                                        <h2 className="text-indigo-700 font-bold uppercase text-xs mb-1 tracking-wider">Education</h2>
                                        {resumeData.education.map((edu) => (
                                            <div key={edu.id} className="mb-2">
                                                <div className="font-semibold">{edu.degree} in {edu.field}</div>
                                                <div className="text-xs text-gray-500">{edu.school} ({edu.startDate} - {edu.endDate})</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {resumeData.skills.length > 0 && (
                                    <div>
                                        <h2 className="text-indigo-700 font-bold uppercase text-xs mb-1 tracking-wider">Skills</h2>
                                        <div className="flex flex-wrap gap-2">
                                            {resumeData.skills.map((skill, i) => (
                                                <span key={i} className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {resumeData.projects.length > 0 && (
                                    <div className="mt-6">
                                        <h2 className="text-indigo-700 font-bold uppercase text-xs mb-1 tracking-wider">Projects</h2>
                                        {resumeData.projects.map((project) => (
                                            <div key={project.id} className="mb-2">
                                                <div className="font-semibold">{project.title}</div>
                                                <div className="text-xs text-gray-500">{project.description}</div>
                                                {project.link && (
                                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline text-xs">
                                                        View Project
                                                    </a>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {resumeData.achievements.length > 0 && (
                                    <div className="mt-6">
                                        <h2 className="text-indigo-700 font-bold uppercase text-xs mb-1 tracking-wider">Achievements</h2>
                                        {resumeData.achievements.map((achievement) => (
                                            <div key={achievement.id} className="mb-2">
                                                <div className="font-semibold">{achievement.title}</div>
                                                <div className="text-xs text-gray-500">{achievement.description}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {resumeData.certificates.length > 0 && (
                                    <div className="mt-6">
                                        <h2 className="text-indigo-700 font-bold uppercase text-xs mb-1 tracking-wider">Certificates</h2>
                                        {resumeData.certificates.map((certificate) => (
                                            <div key={certificate.id} className="mb-2">
                                                <div className="font-semibold">{certificate.title}</div>
                                                <div className="text-xs text-gray-500">Issued by {certificate.issuer} on {certificate.date}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            case "Minimal":
                return (
                    <div className="font-mono text-gray-800 bg-white border border-gray-200 p-6 rounded-xl">
                        {/* Minimal: Monospace, lots of whitespace, simple lines */}
                        <div className="mb-4 border-b pb-2">
                            <h1 className="text-2xl font-bold tracking-tight">{resumeData.personalInfo.name || "Your Name"}</h1>
                            <div className="text-xs text-gray-500">{resumeData.personalInfo.email} | {resumeData.personalInfo.phone} | {resumeData.personalInfo.location}</div>
                        </div>
                        {resumeData.personalInfo.summary && (
                            <div className="mb-4">
                                <h2 className="text-xs font-bold uppercase mb-1 text-gray-400">Summary</h2>
                                <p>{resumeData.personalInfo.summary}</p>
                            </div>
                        )}
                        {resumeData.experience.length > 0 && (
                            <div className="mb-4">
                                <h2 className="text-xs font-bold uppercase mb-1 text-gray-400">Experience</h2>
                                {resumeData.experience.map((exp) => (
                                    <div key={exp.id} className="mb-2">
                                        <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                        <div className="text-xs text-gray-400">{exp.startDate} - {exp.endDate}</div>
                                        <div className="text-sm">{exp.description}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.education.length > 0 && (
                            <div className="mb-4">
                                <h2 className="text-xs font-bold uppercase mb-1 text-gray-400">Education</h2>
                                {resumeData.education.map((edu) => (
                                    <div key={edu.id} className="mb-2">
                                        <div className="font-semibold">{edu.degree} in {edu.field}</div>
                                        <div className="text-xs text-gray-400">{edu.school} ({edu.startDate} - {edu.endDate})</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.skills.length > 0 && (
                            <div>
                                <h2 className="text-xs font-bold uppercase mb-1 text-gray-400">Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {resumeData.skills.map((skill, i) => (
                                        <span key={i} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                        {resumeData.projects.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-xs font-bold uppercase mb-1 text-gray-400">Projects</h2>
                                {resumeData.projects.map((project) => (
                                    <div key={project.id} className="mb-2">
                                        <div className="font-semibold">{project.title}</div>
                                        <div className="text-xs text-gray-400">{project.description}</div>
                                        {project.link && (
                                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:underline text-xs">
                                                View Project
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.achievements.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-xs font-bold uppercase mb-1 text-gray-400">Achievements</h2>
                                {resumeData.achievements.map((achievement) => (
                                    <div key={achievement.id} className="mb-2">
                                        <div className="font-semibold">{achievement.title}</div>
                                        <div className="text-xs text-gray-400">{achievement.description}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.certificates.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-xs font-bold uppercase mb-1 text-gray-400">Certificates</h2>
                                {resumeData.certificates.map((certificate) => (
                                    <div key={certificate.id} className="mb-2">
                                        <div className="font-semibold">{certificate.title}</div>
                                        <div className="text-xs text-gray-400">Issued by {certificate.issuer} on {certificate.date}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            case "Elegant":
                return (
                    <div className="font-serif text-gray-900 bg-gradient-to-br from-white to-gray-100 p-8 rounded-xl shadow">
                        {/* Elegant: Serif fonts, subtle lines, centered header */}
                        <div className="text-center mb-6 border-b pb-2">
                            <h1 className="text-3xl font-extrabold tracking-wide">{resumeData.personalInfo.name || "Your Name"}</h1>
                            <div className="text-sm text-gray-500">{resumeData.personalInfo.email} | {resumeData.personalInfo.phone} | {resumeData.personalInfo.location}</div>
                        </div>
                        {resumeData.personalInfo.summary && (
                            <div className="mb-4">
                                <h2 className="text-base font-semibold mb-1 text-gray-700">Summary</h2>
                                <p>{resumeData.personalInfo.summary}</p>
                            </div>
                        )}
                        {resumeData.experience.length > 0 && (
                            <div className="mb-4">
                                <h2 className="text-base font-semibold mb-1 text-gray-700">Experience</h2>
                                {resumeData.experience.map((exp) => (
                                    <div key={exp.id} className="mb-2">
                                        <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                        <div className="text-xs text-gray-400">{exp.startDate} - {exp.endDate}</div>
                                        <div className="text-sm">{exp.description}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.education.length > 0 && (
                            <div className="mb-4">
                                <h2 className="text-base font-semibold mb-1 text-gray-700">Education</h2>
                                {resumeData.education.map((edu) => (
                                    <div key={edu.id} className="mb-2">
                                        <div className="font-semibold">{edu.degree} in {edu.field}</div>
                                        <div className="text-xs text-gray-400">{edu.school} ({edu.startDate} - {edu.endDate})</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.skills.length > 0 && (
                            <div>
                                <h2 className="text-base font-semibold mb-1 text-gray-700">Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {resumeData.skills.map((skill, i) => (
                                        <span key={i} className="bg-gray-200 text-gray-800 px-2 py-1 rounded text-xs">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                        {resumeData.projects.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-base font-semibold mb-1 text-gray-700">Projects</h2>
                                {resumeData.projects.map((project) => (
                                    <div key={project.id} className="mb-2">
                                        <div className="font-semibold">{project.title}</div>
                                        <div className="text-xs text-gray-400">{project.description}</div>
                                        {project.link && (
                                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:underline text-xs">
                                                View Project
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.achievements.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-base font-semibold mb-1 text-gray-700">Achievements</h2>
                                {resumeData.achievements.map((achievement) => (
                                    <div key={achievement.id} className="mb-2">
                                        <div className="font-semibold">{achievement.title}</div>
                                        <div className="text-xs text-gray-400">{achievement.description}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.certificates.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-base font-semibold mb-1 text-gray-700">Certificates</h2>
                                {resumeData.certificates.map((certificate) => (
                                    <div key={certificate.id} className="mb-2">
                                        <div className="font-semibold">{certificate.title}</div>
                                        <div className="text-xs text-gray-400">Issued by {certificate.issuer} on {certificate.date}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            case "Simple":
                return (
                    <div className="font-sans text-gray-900 bg-white border border-gray-300 p-4 rounded-lg">
                        {/* Simple: Straightforward, easy-to-read, left-aligned */}
                        <div className="mb-4 border-b pb-2">
                            <h1 className="text-2xl font-bold">{resumeData.personalInfo.name || "Your Name"}</h1>
                            <div className="text-xs text-gray-500">{resumeData.personalInfo.email} | {resumeData.personalInfo.phone} | {resumeData.personalInfo.location}</div>
                        </div>
                        {resumeData.personalInfo.summary && (
                            <div className="mb-4">
                                <h2 className="text-sm font-bold mb-1 text-gray-700">Summary</h2>
                                <p>{resumeData.personalInfo.summary}</p>
                            </div>
                        )}
                        {resumeData.experience.length > 0 && (
                            <div className="mb-4">
                                <h2 className="text-sm font-bold mb-1 text-gray-700">Experience</h2>
                                {resumeData.experience.map((exp) => (
                                    <div key={exp.id} className="mb-2">
                                        <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                        <div className="text-xs text-gray-400">{exp.startDate} - {exp.endDate}</div>
                                        <div className="text-sm">{exp.description}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.education.length > 0 && (
                            <div className="mb-4">
                                <h2 className="text-sm font-bold mb-1 text-gray-700">Education</h2>
                                {resumeData.education.map((edu) => (
                                    <div key={edu.id} className="mb-2">
                                        <div className="font-semibold">{edu.degree} in {edu.field}</div>
                                        <div className="text-xs text-gray-400">{edu.school} ({edu.startDate} - {edu.endDate})</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.skills.length > 0 && (
                            <div>
                                <h2 className="text-sm font-bold mb-1 text-gray-700">Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {resumeData.skills.map((skill, i) => (
                                        <span key={i} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                        {resumeData.projects.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-sm font-bold mb-1 text-gray-700">Projects</h2>
                                {resumeData.projects.map((project) => (
                                    <div key={project.id} className="mb-2">
                                        <div className="font-semibold">{project.title}</div>
                                        <div className="text-xs text-gray-400">{project.description}</div>
                                        {project.link && (
                                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:underline text-xs">
                                                View Project
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.achievements.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-sm font-bold mb-1 text-gray-700">Achievements</h2>
                                {resumeData.achievements.map((achievement) => (
                                    <div key={achievement.id} className="mb-2">
                                        <div className="font-semibold">{achievement.title}</div>
                                        <div className="text-xs text-gray-400">{achievement.description}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.certificates.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-sm font-bold mb-1 text-gray-700">Certificates</h2>
                                {resumeData.certificates.map((certificate) => (
                                    <div key={certificate.id} className="mb-2">
                                        <div className="font-semibold">{certificate.title}</div>
                                        <div className="text-xs text-gray-400">Issued by {certificate.issuer} on {certificate.date}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            case "Professional":
                return (
                    <div className="font-sans text-gray-900 bg-gradient-to-br from-gray-50 to-blue-100 p-8 rounded-xl shadow-lg border-2 border-blue-200">
                        {/* Professional: Polished, two-column, blue accents, bold section headers */}
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b-2 border-blue-300 pb-4 mb-6">
                            <div>
                                <h1 className="text-4xl font-extrabold text-blue-800 tracking-tight">{resumeData.personalInfo.name || "Your Name"}</h1>
                                <div className="text-sm text-blue-700">{resumeData.personalInfo.email} | {resumeData.personalInfo.phone}</div>
                            </div>
                            <div className="text-right text-blue-700 font-medium">{resumeData.personalInfo.location}</div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                {resumeData.personalInfo.summary && (
                                    <div className="mb-4">
                                        <h2 className="text-blue-800 font-bold uppercase text-xs mb-1 tracking-wider">Summary</h2>
                                        <p>{resumeData.personalInfo.summary}</p>
                                    </div>
                                )}
                                {resumeData.experience.length > 0 && (
                                    <div className="mb-4">
                                        <h2 className="text-blue-800 font-bold uppercase text-xs mb-1 tracking-wider">Experience</h2>
                                        {resumeData.experience.map((exp) => (
                                            <div key={exp.id} className="mb-2">
                                                <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                                <div className="text-xs text-blue-600">{exp.startDate} - {exp.endDate}</div>
                                                <div className="text-sm">{exp.description}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div>
                                {resumeData.education.length > 0 && (
                                    <div className="mb-4">
                                        <h2 className="text-blue-800 font-bold uppercase text-xs mb-1 tracking-wider">Education</h2>
                                        {resumeData.education.map((edu) => (
                                            <div key={edu.id} className="mb-2">
                                                <div className="font-semibold">{edu.degree} in {edu.field}</div>
                                                <div className="text-xs text-blue-600">{edu.school} ({edu.startDate} - {edu.endDate})</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {resumeData.skills.length > 0 && (
                                    <div>
                                        <h2 className="text-blue-800 font-bold uppercase text-xs mb-1 tracking-wider">Skills</h2>
                                        <div className="flex flex-wrap gap-2">
                                            {resumeData.skills.map((skill, i) => (
                                                <span key={i} className="bg-blue-200 text-blue-900 px-2 py-1 rounded text-xs">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        {resumeData.projects.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-blue-800 font-bold uppercase text-xs mb-1 tracking-wider">Projects</h2>
                                {resumeData.projects.map((project) => (
                                    <div key={project.id} className="mb-2">
                                        <div className="font-semibold">{project.title}</div>
                                        <div className="text-xs text-blue-600">{project.description}</div>
                                        {project.link && (
                                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-xs">
                                                View Project
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.achievements.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-blue-800 font-bold uppercase text-xs mb-1 tracking-wider">Achievements</h2>
                                {resumeData.achievements.map((achievement) => (
                                    <div key={achievement.id} className="mb-2">
                                        <div className="font-semibold">{achievement.title}</div>
                                        <div className="text-xs text-blue-600">{achievement.description}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.certificates.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-blue-800 font-bold uppercase text-xs mb-1 tracking-wider">Certificates</h2>
                                {resumeData.certificates.map((certificate) => (
                                    <div key={certificate.id} className="mb-2">
                                        <div className="font-semibold">{certificate.title}</div>
                                        <div className="text-xs text-blue-600">Issued by {certificate.issuer} on {certificate.date}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            case "Creative":
                return (
                    <div className="font-sans text-gray-900 bg-gradient-to-br from-pink-50 to-purple-100 p-8 rounded-xl shadow-lg border-2 border-pink-200">
                        {/* Creative: Colorful, playful, left sidebar, icons */}
                        <div className="flex flex-col md:flex-row max-w-full gap-2 overflow-auto">
                            <div className="md:w-1/3 md:pr-4 mb-4 md:mb-0 text-xs">
                                <div className="text-center md:text-left">
                                    <h1 className="text-3xl font-extrabold text-pink-700">{resumeData.personalInfo.name || "Your Name"}</h1>
                                    <div className="text-sm text-pink-600">{resumeData.personalInfo.email}</div>
                                    <div className="text-sm text-pink-600">{resumeData.personalInfo.phone}</div>
                                    <div className="text-sm text-pink-600">{resumeData.personalInfo.location}</div>
                                </div>
                                {resumeData.skills.length > 0 && (
                                    <div className="mt-8">
                                        <h2 className="text-pink-700 font-bold uppercase text-xs mb-1 tracking-wider">Skills</h2>
                                        <div className="flex flex-wrap gap-2">
                                            {resumeData.skills.map((skill, i) => (
                                                <span key={i} className="bg-pink-200 text-pink-900 px-2 py-1 rounded text-xs">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="md:w-2/3 text-xs">
                                {resumeData.personalInfo.summary && (
                                    <div className="mb-4">
                                        <h2 className="text-purple-700 font-bold uppercase text-xs mb-1 tracking-wider">Summary</h2>
                                        <p>{resumeData.personalInfo.summary}</p>
                                    </div>
                                )}
                                {resumeData.experience.length > 0 && (
                                    <div className="mb-4">
                                        <h2 className="text-purple-700 font-bold uppercase text-xs mb-1 tracking-wider">Experience</h2>
                                        {resumeData.experience.map((exp) => (
                                            <div key={exp.id} className="mb-2">
                                                <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                                <div className="text-xs text-purple-600">{exp.startDate} - {exp.endDate}</div>
                                                <div className="text-sm">{exp.description}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {resumeData.education.length > 0 && (
                                    <div className="mb-4">
                                        <h2 className="text-purple-700 font-bold uppercase text-xs mb-1 tracking-wider">Education</h2>
                                        {resumeData.education.map((edu) => (
                                            <div key={edu.id} className="mb-2">
                                                <div className="font-semibold">{edu.degree} in {edu.field}</div>
                                                <div className="text-xs text-purple-600">{edu.school} ({edu.startDate} - {edu.endDate})</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        {resumeData.projects.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-purple-700 font-bold uppercase text-xs mb-1 tracking-wider">Projects</h2>
                                {resumeData.projects.map((project) => (
                                    <div key={project.id} className="mb-2">
                                        <div className="font-semibold">{project.title}</div>
                                        <div className="text-xs text-purple-600">{project.description}</div>
                                        {project.link && (
                                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">
                                                View Project
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.achievements.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-purple-700 font-bold uppercase text-xs mb-1 tracking-wider">Achievements</h2>
                                {resumeData.achievements.map((achievement) => (
                                    <div key={achievement.id} className="mb-2">
                                        <div className="font-semibold">{achievement.title}</div>
                                        <div className="text-xs text-purple-600">{achievement.description}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.certificates.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-purple-700 font-bold uppercase text-xs mb-1 tracking-wider">Certificates</h2>
                                {resumeData.certificates.map((certificate) => (
                                    <div key={certificate.id} className="mb-2">
                                        <div className="font-semibold">{certificate.title}</div>
                                        <div className="text-xs text-purple-600">Issued by {certificate.issuer} on {certificate.date}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            case "Executive":
                return (
                    <div className="font-serif text-gray-900 bg-gradient-to-br from-yellow-50 to-gray-100 p-8 rounded-xl shadow-lg border-2 border-yellow-200">
                        {/* Executive: Serif, gold accents, strong dividers, right sidebar */}
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b-2 border-yellow-400 pb-4 mb-6">
                            <div>
                                <h1 className="text-4xl font-extrabold text-yellow-700 tracking-tight">{resumeData.personalInfo.name || "Your Name"}</h1>
                                <div className="text-sm text-yellow-700">{resumeData.personalInfo.email} | {resumeData.personalInfo.phone}</div>
                            </div>
                            <div className="text-right text-yellow-700 font-medium">{resumeData.personalInfo.location}</div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-w-full text-xs overflow-auto">
                            <div>
                                {resumeData.personalInfo.summary && (
                                    <div className="mb-4">
                                        <h2 className="text-yellow-700 font-bold uppercase text-xs mb-1 tracking-wider">Summary</h2>
                                        <p>{resumeData.personalInfo.summary}</p>
                                    </div>
                                )}
                                {resumeData.experience.length > 0 && (
                                    <div className="mb-4">
                                        <h2 className="text-yellow-700 font-bold uppercase text-xs mb-1 tracking-wider">Experience</h2>
                                        {resumeData.experience.map((exp) => (
                                            <div key={exp.id} className="mb-2">
                                                <div className="font-semibold">{exp.position} <span className="font-normal">@ {exp.company}</span></div>
                                                <div className="text-xs text-yellow-600">{exp.startDate} - {exp.endDate}</div>
                                                <div className="text-sm">{exp.description}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div>
                                {resumeData.education.length > 0 && (
                                    <div className="mb-4">
                                        <h2 className="text-yellow-700 font-bold uppercase text-xs mb-1 tracking-wider">Education</h2>
                                        {resumeData.education.map((edu) => (
                                            <div key={edu.id} className="mb-2">
                                                <div className="font-semibold">{edu.degree} in {edu.field}</div>
                                                <div className="text-xs text-yellow-600">{edu.school} ({edu.startDate} - {edu.endDate})</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {resumeData.skills.length > 0 && (
                                    <div>
                                        <h2 className="text-yellow-700 font-bold uppercase text-xs mb-1 tracking-wider">Skills</h2>
                                        <div className="flex flex-wrap gap-2">
                                            {resumeData.skills.map((skill, i) => (
                                                <span key={i} className="bg-yellow-200 text-yellow-900 px-2 py-1 rounded text-xs">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        {resumeData.projects.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-yellow-700 font-bold uppercase text-xs mb-1 tracking-wider">Projects</h2>
                                {resumeData.projects.map((project) => (
                                    <div key={project.id} className="mb-2">
                                        <div className="font-semibold">{project.title}</div>
                                        <div className="text-xs text-yellow-600">{project.description}</div>
                                        {project.link && (
                                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:underline text-xs">
                                                View Project
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.achievements.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-yellow-700 font-bold uppercase text-xs mb-1 tracking-wider">Achievements</h2>
                                {resumeData.achievements.map((achievement) => (
                                    <div key={achievement.id} className="mb-2">
                                        <div className="font-semibold">{achievement.title}</div>
                                        <div className="text-xs text-yellow-600">{achievement.description}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {resumeData.certificates.length > 0 && (
                            <div className="mt-6">
                                <h2 className="text-yellow-700 font-bold uppercase text-xs mb-1 tracking-wider">Certificates</h2>
                                {resumeData.certificates.map((certificate) => (
                                    <div key={certificate.id} className="mb-2">
                                        <div className="font-semibold">{certificate.title}</div>
                                        <div className="text-xs text-yellow-600">Issued by {certificate.issuer} on {certificate.date}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            default:
                return null;
        }
    }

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
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Resume Builder</h1>
                    <p className="text-gray-600">Create your professional resume with our AI-powered builder</p>
                </motion.div>

                {/* Main Content */}
                <div className="lg:col-span-2 grid lg:grid-cols-2 gap-8">
                    {/* Sidebar Navigation */}
                    <SidebarNav />

                    {/* Template Switcher - Moved here */}
                    <TemplateSwitcher />

                    {/* Form Section */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-white rounded-xl shadow-lg p-6"
                        >
                            {/* Action Buttons */}
                            <div className="flex justify-between items-center mb-6">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={clearAllData}
                                    className="px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors text-sm"
                                >
                                    🗑️ Clear All
                                </motion.button>
                                <div className="text-sm text-gray-500">
                                    {resumeData.experience.length} experiences • {resumeData.education.length} education • {resumeData.skills.length} skills
                                </div>
                            </div>

                            {/* Section Title */}
                            <div className="mb-6">
                                <h2 className="text-xl font-semibold text-gray-900">
                                    {sections.find(s => s.id === activeSection)?.name}
                                </h2>
                                <p className="text-sm text-gray-600">
                                    {activeSection === 'personal' && 'Enter your personal information and contact details'}
                                    {activeSection === 'experience' && 'Add your work experience and professional background'}
                                    {activeSection === 'education' && 'Include your educational background and qualifications'}
                                    {activeSection === 'skills' && 'List your technical and professional skills'}
                                    {activeSection === 'projects' && 'Showcase your projects and achievements'}
                                    {activeSection === 'achievements' && 'Highlight your accomplishments and awards'}
                                    {activeSection === 'certificates' && 'Add your certifications and training'}
                                </p>
                            </div>

                            {/* Dynamic Section Content */}
                            {renderActiveSection()}
                        </motion.div>
                    </div>

                    {/* Preview Section */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="bg-white rounded-xl shadow-lg p-6 sticky top-8"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-semibold text-gray-900">Live Preview</h3>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={downloadPDF}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center space-x-2"
                                >
                                    📄 Download PDF
                                </motion.button>
                            </div>

                            <div className="overflow-auto max-h-[600px]">
                                <ResumePreview />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <Footer />
            <AISuggestions />
            <ToastContainer />
        </div>
    );
} 
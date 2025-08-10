"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "./Toast";

interface Suggestion {
    id: string;
    type: "summary" | "experience" | "skill";
    content: string;
    confidence: number;
}

export default function AISuggestions() {
    const [isOpen, setIsOpen] = useState(false);
    const [suggestions, setSuggestions] = useState<Suggestion[]>([
        {
            id: "1",
            type: "summary",
            content: "Experienced software developer with 5+ years in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of delivering scalable solutions and leading development teams.",
            confidence: 0.95
        },
        {
            id: "2",
            type: "experience",
            content: "Led development of microservices architecture resulting in 40% performance improvement and 60% reduction in deployment time.",
            confidence: 0.88
        },
        {
            id: "3",
            type: "skill",
            content: "React, TypeScript, Node.js, AWS, Docker, Kubernetes, PostgreSQL, Redis",
            confidence: 0.92
        }
    ]);

    const [selectedType, setSelectedType] = useState<string>("all");
    const [isGenerating, setIsGenerating] = useState(false);
    const { showToast } = useToast();

    const filteredSuggestions = selectedType === "all"
        ? suggestions
        : suggestions.filter(s => s.type === selectedType);

    const getConfidenceColor = (confidence: number) => {
        if (confidence >= 0.9) return "text-green-600";
        if (confidence >= 0.8) return "text-yellow-600";
        return "text-red-600";
    };

    const getConfidenceText = (confidence: number) => {
        if (confidence >= 0.9) return "High";
        if (confidence >= 0.8) return "Medium";
        return "Low";
    };

    const handleUseSuggestion = (suggestion: Suggestion) => {
        // In a real app, this would integrate with the resume builder
        // For now, we'll show a notification
        showToast(`Using suggestion: ${suggestion.content.substring(0, 50)}...`, "success");
    };

    const handleRegenerateSuggestion = async (suggestionId: string) => {
        setIsGenerating(true);
        try {
            // Simulate AI regeneration
            await new Promise(resolve => setTimeout(resolve, 2000));

            const newSuggestions = suggestions.map(s => {
                if (s.id === suggestionId) {
                    return {
                        ...s,
                        content: generateNewContent(s.type),
                        confidence: Math.random() * 0.3 + 0.7 // Random confidence between 0.7-1.0
                    };
                }
                return s;
            });

            setSuggestions(newSuggestions);
        } catch (error) {
            console.error('Error regenerating suggestion:', error);
        } finally {
            setIsGenerating(false);
        }
    };

    const generateNewContent = (type: string) => {
        const contentMap = {
            summary: [
                "Dynamic professional with extensive experience in software development and team leadership. Skilled in modern web technologies and agile methodologies.",
                "Results-driven developer with a passion for creating innovative solutions. Expert in full-stack development and cloud architecture.",
                "Seasoned technology professional with proven expertise in building scalable applications and mentoring development teams."
            ],
            experience: [
                "Implemented CI/CD pipelines that reduced deployment time by 70% and improved code quality through automated testing.",
                "Designed and developed RESTful APIs serving over 1M daily requests with 99.9% uptime.",
                "Mentored junior developers and conducted code reviews, improving team productivity by 25%."
            ],
            skill: [
                "JavaScript, Python, Java, SQL, Git, Agile, Scrum, JIRA, AWS, Azure",
                "React, Vue.js, Angular, Node.js, Express, MongoDB, MySQL, Docker",
                "Machine Learning, Data Analysis, Python, R, TensorFlow, Pandas, NumPy"
            ]
        };

        const options = contentMap[type as keyof typeof contentMap] || contentMap.summary;
        return options[Math.floor(Math.random() * options.length)];
    };

    const handleGenerateNewSuggestions = async () => {
        setIsGenerating(true);
        try {
            // Simulate AI generation
            await new Promise(resolve => setTimeout(resolve, 3000));

            const newSuggestions: Suggestion[] = [
                {
                    id: Date.now().toString(),
                    type: "summary",
                    content: generateNewContent("summary"),
                    confidence: Math.random() * 0.3 + 0.7
                },
                {
                    id: (Date.now() + 1).toString(),
                    type: "experience",
                    content: generateNewContent("experience"),
                    confidence: Math.random() * 0.3 + 0.7
                },
                {
                    id: (Date.now() + 2).toString(),
                    type: "skill",
                    content: generateNewContent("skill"),
                    confidence: Math.random() * 0.3 + 0.7
                }
            ];

            setSuggestions(newSuggestions);
        } catch (error) {
            console.error('Error generating new suggestions:', error);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="relative">
            {/* AI Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 flex items-center justify-center"
            >
                <span className="text-xl">🤖</span>
            </motion.button>

            {/* Suggestions Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed bottom-24 right-6 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-40"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <span className="text-xl">🤖</span>
                                    <h3 className="font-semibold text-gray-900">AI Suggestions</h3>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    ✕
                                </button>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                                Get intelligent recommendations for your resume
                            </p>
                        </div>

                        {/* Filter Tabs */}
                        <div className="p-4 border-b border-gray-200">
                            <div className="flex space-x-1">
                                {["all", "summary", "experience", "skill"].map((type) => (
                                    <button
                                        key={type}
                                        onClick={() => setSelectedType(type)}
                                        className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${selectedType === type
                                            ? "bg-blue-100 text-blue-700"
                                            : "text-gray-600 hover:text-gray-900"
                                            }`}
                                    >
                                        {type.charAt(0).toUpperCase() + type.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Suggestions List */}
                        <div className="max-h-96 overflow-y-auto">
                            {filteredSuggestions.length > 0 ? (
                                filteredSuggestions.map((suggestion, index) => (
                                    <motion.div
                                        key={suggestion.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        className="p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50"
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <span className="text-xs font-medium text-gray-500 uppercase">
                                                {suggestion.type}
                                            </span>
                                            <div className="flex items-center space-x-2">
                                                <span className={`text-xs font-medium ${getConfidenceColor(suggestion.confidence)}`}>
                                                    {getConfidenceText(suggestion.confidence)}
                                                </span>
                                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                                            {suggestion.content}
                                        </p>
                                        <div className="flex space-x-2">
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => handleUseSuggestion(suggestion)}
                                                className="px-3 py-1 bg-blue-600 text-white text-xs rounded-md hover:bg-blue-700 transition-colors"
                                            >
                                                Use This
                                            </motion.button>
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => handleRegenerateSuggestion(suggestion.id)}
                                                disabled={isGenerating}
                                                className="px-3 py-1 border border-gray-300 text-gray-600 text-xs rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50"
                                            >
                                                {isGenerating ? "..." : "Regenerate"}
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="p-8 text-center">
                                    <span className="text-4xl mb-4 block">🤔</span>
                                    <p className="text-gray-600 text-sm">
                                        No suggestions available for this category
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="p-4 bg-gray-50 rounded-b-xl">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleGenerateNewSuggestions}
                                disabled={isGenerating}
                                className="w-full py-2 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                            >
                                {isGenerating ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Generating...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>✨</span>
                                        <span>Generate New Suggestions</span>
                                    </>
                                )}
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
} 
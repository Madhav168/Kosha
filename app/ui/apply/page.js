"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, DollarSign, Clock, Laptop, Building2, CheckSquare, GraduationCap } from 'lucide-react';
import { notFound } from 'next/navigation'; // Next.js utility for 404 pages

// --- EXPANDED MOCK DATA (from your internships/page.js) ---
// In a real application, you would fetch a single internship's data from your API.
const mockAllInternships = [
    { id: 1, title: "Frontend Developer Intern", company: "InnovateTech Solutions", location: "Bangalore, KA", stipend: "₹25,000/mo", category: "Information Technology & Software Development", duration: "3 Months", mode: "On-site", positions: 5, qualifications: "B.Tech CSE, 3rd Year+", description: "Work with our product team to build and maintain user-facing features. You will gain hands-on experience with React, TypeScript, and modern CI/CD pipelines.", responsibilities: ["Develop new UI components", "Write clean, testable code", "Collaborate with designers and backend engineers"], skills: ["React", "JavaScript", "HTML/CSS", "Git", "TypeScript"] },
    { id: 2, title: "Data Analyst Intern", company: "Data Insights Corp.", location: "Remote", stipend: "₹20,000/mo", category: "Data Science & Analytics", duration: "6 Months", mode: "Remote", positions: 3, qualifications: "Any Graduate with Statistics/Math background", description: "Analyze large datasets to identify trends, create insightful reports, and contribute to data-driven decision making across the organization.", responsibilities: ["Clean and process raw data", "Create visualizations and dashboards", "Present findings to stakeholders"], skills: ["SQL", "Python", "Pandas", "Tableau", "Excel"] },
    { id: 3, title: "Public Policy Research Intern", company: "NITI Aayog", location: "New Delhi, DL", stipend: "₹15,000/mo", category: "Government & Public Policy", duration: "2 Months", mode: "On-site", positions: 10, qualifications: "Pursuing UG/PG in Social Sciences, Economics, or Law", description: "Assist in research, drafting reports, and organizing consultations on key national policies. A unique opportunity to contribute to nation-building.", responsibilities: ["Conduct literature reviews", "Assist in data collection", "Prepare policy briefs"], skills: ["Research", "Writing", "MS Office", "Public Speaking"] },
    { id: 4, title: "Backend Engineer Intern", company: "SecureCloud Services", location: "Hyderabad, TS", stipend: "₹22,000/mo", category: "Information Technology & Software Development", duration: "4 Months", mode: "Hybrid", positions: 4, qualifications: "B.Tech in CS/IT or related fields", description: "Join our infrastructure team to design, develop, and maintain scalable backend services and APIs using Node.js and AWS.", responsibilities: ["Develop RESTful APIs", "Manage database schemas", "Implement security best practices"], skills: ["Node.js", "Express", "MongoDB", "AWS", "Docker"] },
    // Add other detailed internship objects here
];
// --- END DATA ---


// --- Helper Component for Detail Sections ---
const DetailSection = ({ icon, title, children }) => (
    <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
    >
        <div className="flex items-center gap-3 mb-4">
            {icon}
            <h2 className="text-2xl font-bold text-blue-900">{title}</h2>
        </div>
        <div className="prose prose-slate max-w-none text-slate-600">
            {children}
        </div>
    </motion.div>
);

export default function InternshipApplyPage({ params }) {
    const internship = mockAllInternships[0];

    if (!internship) {
        notFound();
    }
    
    // State to control the grid reveal animation
    const [isRevealed, setIsRevealed] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => setIsRevealed(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const blocks = Array.from({ length: 25 }); // 5x5 grid for reveal

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-blue-50/50 via-white to-orange-50/50">
            {/* --- Grid Reveal Animation --- */}
            <AnimatePresence>
                {!isRevealed && (
                    <motion.div
                        className="absolute inset-0 grid grid-cols-5 grid-rows-5 z-50 pointer-events-none"
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {blocks.map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                transition={{ duration: 0.4, delay: 0.05 * (i % 5 + Math.floor(i / 5)), ease: "easeIn" }}
                            />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
            
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
                <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-12">
                    
                    {/* --- Left Column (Sticky on Desktop) --- */}
                    <motion.div 
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                        className="lg:col-span-1 lg:sticky lg:top-28 h-fit bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-slate-200"
                    >
                        <p className="font-semibold text-blue-800 flex items-center gap-2"><Building2 size={16} /> {internship.company}</p>
                        <h1 className="text-3xl font-extrabold text-blue-900 mt-2">{internship.title}</h1>
                        
                        <div className="mt-4 space-y-3 text-slate-600">
                             <p className="flex items-center gap-2"><MapPin size={16} className="text-orange-500" /> {internship.location}</p>
                             <p className="flex items-center gap-2"><DollarSign size={16} className="text-orange-500" /> {internship.stipend}</p>
                             <p className="flex items-center gap-2"><Clock size={16} className="text-orange-500" /> {internship.duration}</p>
                             <p className="flex items-center gap-2"><Laptop size={16} className="text-orange-500" /> {internship.mode}</p>
                        </div>

                        <motion.button 
                           whileHover={{ scale: 1.05, y: -3, boxShadow: "0 10px 20px -5px rgba(249, 115, 22, 0.4)" }}
                           whileTap={{ scale: 0.95 }}
                           className="mt-6 w-full bg-orange-500 text-white font-bold py-3 rounded-lg shadow-md transition-all duration-300"
                        >
                            Apply Now
                        </motion.button>
                    </motion.div>
                    
                    {/* --- Right Column (Scrollable Content) --- */}
                    <div className="lg:col-span-2 mt-10 lg:mt-0 space-y-12">
                        <DetailSection icon={<Briefcase size={20} className="text-orange-500"/>} title="Job Description">
                            <p>{internship.description}</p>
                        </DetailSection>

                        <DetailSection icon={<CheckSquare size={20} className="text-orange-500"/>} title="Responsibilities">
                            <ul className="list-disc pl-5 space-y-1">
                                {internship.responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}
                            </ul>
                        </DetailSection>
                        
                        <DetailSection icon={<GraduationCap size={20} className="text-orange-500"/>} title="Eligibility & Skills">
                             <p className="font-semibold text-slate-700">Minimum Qualification:</p>
                             <p className="mb-4">{internship.qualifications}</p>
                             <p className="font-semibold text-slate-700">Required Skills:</p>
                             <div className="flex flex-wrap gap-2 mt-2">
                                {internship.skills.map((skill, i) => (
                                    <motion.span 
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ type: "spring", stiffness: 200, damping: 10, delay: i * 0.1 }}
                                        className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </DetailSection>
                    </div>
                </div>
            </main>
        </div>
    );
}

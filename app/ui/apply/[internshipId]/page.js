"use client";

import React, { useState, useEffect, use } from 'react'; // <-- ADD 'use' TO THE IMPORT
import { motion, AnimatePresence } from "framer-motion";
import {
    Briefcase, MapPin, DollarSign, Clock, Laptop, Building2,
    CheckSquare, GraduationCap, Users, Calendar, Info, Loader2
} from 'lucide-react';
import { notFound } from 'next/navigation';
import Image from 'next/image';

// Helper component for detail sections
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
    // --- THIS IS THE FIX ---
    // 1. Use the 'use' hook to unwrap the params promise
    const resolvedParams = use(params);
    // 2. Destructure the id from the resolved object
    const { internshipId } = resolvedParams;
    // --- END OF FIX ---

    const [internship, setInternship] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!internshipId) return;

        const fetchInternshipDetails = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/internships/${internshipId}`);
                if (!response.ok) {
                    if (response.status === 404) notFound();
                    throw new Error('Failed to fetch internship details');
                }
                const data = await response.json();
                setInternship(data);
            } catch (error) {
                console.error("Error fetching internship:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchInternshipDetails();
    }, [internshipId]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-orange-500 animate-spin" />
            </div>
        );
    }

    if (!internship) {
        return notFound();
    }

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-blue-50/50 via-white to-orange-50/50">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-15 md:py-15">
                <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-12">

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="lg:col-span-1 lg:sticky lg:top-28 h-fit bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-slate-200"
                    >
                        <div className="flex items-start gap-4 mb-4">
                            <Image
                                src={internship.companyDetails.logoUrl}
                                alt={`${internship.companyDetails.name} logo`}
                                width={100}  // Explicit size in pixels
                                height={100} // Explicit size in pixels
                                className="md:mt-10 mt-1 rounded-lg object-cover border border-slate-200"
                            />
                            <div>
                                <p className="font-semibold text-blue-800 flex items-center gap-2">
                                    <Building2 size={16} /> {internship.companyDetails.name}
                                </p>
                                <h1 className="text-2xl lg:text-3xl font-extrabold text-blue-900 mt-1">{internship.role}</h1>
                            </div>
                        </div>

                        <div className="mt-4 space-y-3 text-slate-600 border-t border-slate-200 pt-4">
                            <p className="flex items-center gap-2"><MapPin size={16} className="text-orange-500" /> {internship.location}</p>
                            <p className="flex items-center gap-2"><DollarSign size={16} className="text-orange-500" /> ₹{internship.stipend.toLocaleString('en-IN')}/month</p>
                            <p className="flex items-center gap-2"><Clock size={16} className="text-orange-500" /> {internship.duration}</p>
                            <p className="flex items-center gap-2"><Laptop size={16} className="text-orange-500" /> {internship.workMode}</p>
                            <p className="flex items-center gap-2"><Users size={16} className="text-orange-500" /> {internship.capacity} Positions</p>
                            <p className="flex items-center gap-2 font-medium text-red-600"><Calendar size={16} /> Apply by {new Date(internship.deadline).toLocaleDateString('en-GB')}</p>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05, y: -3, boxShadow: "0 10px 20px -5px rgba(249, 115, 22, 0.4)" }}
                            whileTap={{ scale: 0.95 }}
                            className="mt-6 w-full bg-orange-500 text-white font-bold py-3 rounded-lg shadow-md transition-all duration-300"
                        >
                            Apply Now
                        </motion.button>
                    </motion.div>

                    <div className="lg:col-span-2 mt-10 lg:mt-0 space-y-12">
                        <DetailSection icon={<Info size={20} className="text-orange-500" />} title={`About ${internship.companyDetails.name}`}>
                            <p>{internship.companyDetails.about}</p>
                        </DetailSection>

                        <DetailSection icon={<Briefcase size={20} className="text-orange-500" />} title="Internship Description">
                            <p>{internship.description}</p>
                        </DetailSection>

                        <DetailSection icon={<CheckSquare size={20} className="text-orange-500" />} title="Key Responsibilities">
                            <ul className="list-disc pl-5 space-y-1">
                                {internship.responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}
                            </ul>
                        </DetailSection>

                        <DetailSection icon={<GraduationCap size={20} className="text-orange-500" />} title="Eligibility & Skills">
                            <p className="font-semibold text-slate-700">Minimum Qualification:</p>
                            <p className="mb-4">{internship.minQualification}</p>
                            {internship.minCGPA > 0 && (
                                <>
                                    <p className="font-semibold text-slate-700">Minimum CGPA:</p>
                                    <p className="mb-4">{internship.minCGPA} out of 10</p>
                                </>
                            )}
                            <p className="font-semibold text-slate-700">Required Skills:</p>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {internship.requiredSkills.map((skill, i) => (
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
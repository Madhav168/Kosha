"use client";

import React, { useState, useEffect, use } from 'react';
import { motion } from "framer-motion";
import { 
    Briefcase, MapPin, DollarSign, Clock, Laptop, Building2, 
    CheckSquare, GraduationCap, Users, Calendar, Info, Loader2, CheckCircle, Lock
} from 'lucide-react';
import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import { useAuth } from '@clerk/nextjs';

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
    const resolvedParams = use(params);
    const { internshipId } = resolvedParams;

    const [internship, setInternship] = useState(null);
    const [userProfile, setUserProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const { getToken, userId } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!internshipId || !userId) return;

        const fetchData = async () => {
            try {
                const token = await getToken();
                
                // Fetch internship and user profile data in parallel
                const [internshipRes, profileRes] = await Promise.all([
                    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/internships/${internshipId}`),
                    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/profile`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    })
                ]);

                if (!internshipRes.ok) {
                    if (internshipRes.status === 404) notFound();
                    throw new Error('Failed to fetch internship details');
                }
                const internshipData = await internshipRes.json();
                setInternship(internshipData);
                
                if (profileRes.ok) {
                    const profileData = await profileRes.json();
                    setUserProfile(profileData);
                } else if (profileRes.status === 404) {
                    // User is logged in but has no profile, maybe redirect?
                    // For now, we'll just assume they can't apply
                    setUserProfile({ allocatedInternship: 'NO_PROFILE' });
                }

            } catch (error) {
                console.error("Error fetching page data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [internshipId, userId, getToken]);

    // Determine the button's state
    let allocationStatus = 'canApply';
    if (userProfile?.allocatedInternship) {
        if (userProfile.allocatedInternship === internshipId) {
            allocationStatus = 'allocatedHere';
        } else {
            allocationStatus = 'allocatedElsewhere';
        }
    }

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

    const renderApplyButton = () => {
        switch (allocationStatus) {
            case 'allocatedHere':
                return (
                    <div className="mt-6 w-full bg-green-100 text-green-800 font-bold py-3 rounded-lg flex items-center justify-center gap-2 border border-green-300">
                        <CheckCircle size={20} /> Allocated to You
                    </div>
                );
            case 'allocatedElsewhere':
                return (
                    <button disabled className="mt-6 w-full bg-slate-200 text-slate-500 font-bold py-3 rounded-lg flex items-center justify-center gap-2 cursor-not-allowed">
                        <Lock size={16} /> Placement Finalized
                    </button>
                );
            default: // canApply
                return (
                     <motion.button 
                       whileHover={{ scale: 1.05, y: -3, boxShadow: "0 10px 20px -5px rgba(249, 115, 22, 0.4)" }}
                       whileTap={{ scale: 0.95 }}
                       className="mt-6 w-full bg-orange-500 text-white font-bold py-3 rounded-lg shadow-md transition-all duration-300"
                    >
                       Apply Now
                    </motion.button>
                );
        }
    };
    
    return (
        <div className="relative min-h-screen bg-gradient-to-br from-blue-50/50 via-white to-orange-50/50">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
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
                                width={100}
                                height={100}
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

                        {renderApplyButton()}

                    </motion.div>
                    
                    <div className="lg:col-span-2 mt-10 lg:mt-0 space-y-12">
                        <DetailSection icon={<Info size={20} className="text-orange-500"/>} title={`About ${internship.companyDetails.name}`}>
                            <p>{internship.companyDetails.about}</p>
                        </DetailSection>

                        <DetailSection icon={<Briefcase size={20} className="text-orange-500"/>} title="Internship Description">
                            <p>{internship.description}</p>
                        </DetailSection>

                        <DetailSection icon={<CheckSquare size={20} className="text-orange-500"/>} title="Key Responsibilities">
                            <ul className="list-disc pl-5 space-y-1">
                                {internship.responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}
                            </ul>
                        </DetailSection>
                        
                        <DetailSection icon={<GraduationCap size={20} className="text-orange-500"/>} title="Eligibility & Skills">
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
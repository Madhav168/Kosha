"use client";

import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import {
    Briefcase, MapPin, Award, FileText, Edit, Upload,
    BarChart2, CheckCircle, ArrowRight, GraduationCap,
    Target, List, Mail, Users, Monitor, Loader2
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useUser, useAuth } from '@clerk/nextjs';

// --- Reusable Components ---

const StatCard = ({ icon, label, value }) => (
    <div className="bg-slate-100/70 rounded-lg p-4 flex items-center gap-4">
        <div className="bg-white p-3 rounded-full shadow-sm">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-lg font-bold text-blue-900 truncate">{value || 'Not set'}</p>
        </div>
    </div>
);

// --- UPDATED InternshipCard Component ---
const InternshipCard = ({ internship }) => {
    // Note: The 'type' and 'matchScore' are placeholders for when your AI is ready.
    // We'll give them default values for now.
    const type = "Recommended";
    const matchScore = Math.floor(Math.random() * (95 - 80 + 1)) + 80; // Random score between 80-95
    let tagColor = "bg-slate-200 text-slate-700";
    if (type === "Top Match") tagColor = "bg-green-100 text-green-800";
    if (type === "Govt. Opportunity") tagColor = "bg-orange-100 text-orange-800";

    return (
        <motion.div
            whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)" }}
            className="bg-white rounded-lg border border-slate-200 overflow-hidden transition-all duration-300 flex flex-col h-full"
        >
            <div className="p-5 flex-grow">
                <div className="flex justify-between items-start">
                    <div className="flex items-start gap-4">
                        <Image
                            src={internship.companyDetails.logoUrl}
                            alt={`${internship.companyDetails.name} logo`}
                            width={48}  // Replaces w-12
                            height={48} // Replaces h-12
                            className="mt-4 rounded-md object-cover border border-slate-200 flex-shrink-0"
                        />
                        <div>
                            <p className={`text-xs font-semibold px-2 py-1 rounded-full ${tagColor} inline-block`}>{type}</p>
                            <h3 className="text-lg font-bold text-blue-900 mt-2 leading-tight">{internship.role}</h3>
                            <p className="text-sm text-slate-600 flex items-center gap-1.5 mt-1">
                                <Briefcase size={14} />
                                {internship.companyDetails.name}
                            </p>
                        </div>
                    </div>
                    <div className="text-right flex-shrink-0 ml-2">
                        <p className="text-lg font-semibold text-orange-600">₹{internship.stipend.toLocaleString('en-IN')}/mo</p>
                        <p className="text-xs text-slate-500">Match: {matchScore}%</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500 mt-3">
                    <MapPin size={14} />
                    <span>{internship.location}</span>
                </div>
            </div>
            <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 mt-auto">
                <Link href={`/ui/apply/${internship._id}`}>
                    <button className="w-full text-center font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-md py-2 transition-colors duration-300 flex items-center justify-center gap-2">
                        View Details <ArrowRight size={16} />
                    </button>
                </Link>
            </div>
        </motion.div>
    );
};

// --- Main Dashboard Page Component ---
export default function DashboardPage() {
    const [userProfile, setUserProfile] = useState(null);
    const [matchedInternships, setMatchedInternships] = useState([]);
    const [loading, setLoading] = useState(true);
    const { getToken, userId } = useAuth();
    const { user } = useUser();
    const router = useRouter();

    useEffect(() => {
        const fetchData = async () => {
            if (!userId) return;

            try {
                const token = await getToken();

                // Fetch user profile
                const profileResponse = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/profile`, {
                    headers: { 'Authorization': `Bearer ${token}` },
                });

                if (profileResponse.status === 404) {
                    router.push('/sign-up');
                    return;
                }
                if (!profileResponse.ok) throw new Error('Failed to fetch user profile');
                const profileData = await profileResponse.json();
                setUserProfile(profileData);

                // Fetch recommended internships
                const internshipsResponse = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/internships/recommendations`);
                if (!internshipsResponse.ok) throw new Error('Failed to fetch internships');
                const internshipData = await internshipsResponse.json();
                setMatchedInternships(internshipData);

            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [userId, getToken, router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-12 h-12 text-orange-500 animate-spin" />
                    <p className="text-slate-600 font-semibold">Loading Your Dashboard...</p>
                </div>
            </div>
        );
    }

    if (!userProfile) return null;

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            <div className="max-w-7xl mx-auto p-4 md:p-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-blue-900">Welcome, <span className='text-orange-500'>{userProfile.fullName}!</span></h1>
                        <p className="text-slate-500 mt-1">Here&apos;s your personalized internship portal. Let&apos;s find your perfect match.</p>
                    </div>
                </header>
                <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200 text-center">
                            <div className="flex justify-center mb-4">
                                <Image
                                    src={user?.imageUrl || "https://via.placeholder.com/150"}
                                    alt={userProfile.fullName}
                                    width={96}
                                    height={96}
                                    className="rounded-full object-cover border-4 border-orange-200 shadow-md"
                                />
                            </div>
                            <h2 className="text-xl font-bold text-blue-900">{userProfile.fullName}</h2>
                            <p className="text-sm text-slate-500">{userProfile.degree}</p>
                            <p className="text-xs text-slate-400 mt-1">{userProfile.college}</p>
                            <div className="mt-6">
                                <Link href="/ui/profile" className='block'>
                                    <button className="w-full text-center font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-md py-2.5 px-4 transition-colors duration-300 flex items-center justify-center gap-2">
                                        <FileText size={16} /> View Full Profile
                                    </button>
                                </Link>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <StatCard icon={<Mail size={22} className="text-purple-500" />} label="Email" value={userProfile.email} />
                            <StatCard icon={<Users size={22} className="text-cyan-500" />} label="Category" value={userProfile.category} />
                            <StatCard icon={<Monitor size={22} className="text-red-500" />} label="Preferred Work Mode" value={userProfile.workMode} />
                        </div>
                    </div>
                    <div className="lg:col-span-2">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-blue-900">Your Internship Matches</h2>
                            <Link href="/ui/internships" className="font-semibold text-orange-600 hover:underline">View all</Link>
                        </div>
                        <div className="space-y-5">
                            {matchedInternships.length > 0 ? (
                                matchedInternships.map(internship => (
                                    <InternshipCard key={internship._id} internship={internship} />
                                ))
                            ) : (
                                <div className="bg-white rounded-lg p-8 text-center border-dashed border-2 border-slate-300">
                                    <h3 className="text-lg font-semibold text-slate-700">No recommended internships found.</h3>
                                    <p className="text-slate-500 mt-2">Explore all internships to find an opportunity.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
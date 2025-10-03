"use client";

// --- THE FIX IS HERE ---
// Import useState and useEffect from 'react'
import React, { useState, useEffect } from 'react'; 
// Import useRouter separately from 'next/navigation'
import { useRouter } from 'next/navigation';

// --- Your other imports ---
import { motion } from "framer-motion";
import { 
    Briefcase, MapPin, Award, FileText, Edit, Upload, 
    BarChart2, CheckCircle, ArrowRight, GraduationCap, 
    Target, List, Mail, Users, Monitor, Loader2 
} from 'lucide-react';
import Link from 'next/link';
import { useUser, useAuth } from '@clerk/nextjs';
import Image from 'next/image';

// ... the rest of your component code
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
const InternshipCard = ({ internship, isAllocated }) => { // <-- Now accepts 'isAllocated' prop
    let tag, tagColor;
    if (isAllocated) {
        tag = "Your Placement!";
        tagColor = "bg-green-100 text-green-800";
    } else if (internship.matchScore >= 90) {
        tag = "Top Match";
        tagColor = "bg-green-100 text-green-800";
    } else if (internship.matchScore >= 70) {
        tag = "Good Match";
        tagColor = "bg-blue-100 text-blue-800";
    } else {
        tag = "Recommended";
        tagColor = "bg-slate-200 text-slate-700";
    }
    if (internship.companyDetails.industry === "Government & Public Policy") {
        tag = "Govt. Opportunity";
        tagColor = "bg-orange-100 text-orange-800";
    }

    return (
        <motion.div 
            whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)" }}
            // Add a green border if allocated
            className={`bg-white rounded-lg border transition-all duration-300 flex flex-col h-full ${isAllocated ? 'border-green-400 shadow-lg' : 'border-slate-200'}`}
        >
            <div className="p-5 flex-grow">
                <div className="flex justify-between items-start">
                    <div className="flex items-start gap-4">
                        <Image 
                            src={internship.companyDetails.logoUrl} 
                            alt={`${internship.companyDetails.name} logo`}
                            width={48} height={48}
                            className="rounded-md object-cover border border-slate-200 flex-shrink-0"
                        />
                        <div>
                            <p className={`text-xs font-semibold px-2 py-1 rounded-full ${tagColor} inline-block`}>{tag}</p>
                            <h3 className="text-lg font-bold text-blue-900 mt-2 leading-tight">{internship.role}</h3>
                            <p className="text-sm text-slate-600 flex items-center gap-1.5 mt-1">
                                <Briefcase size={14} /> 
                                {internship.companyDetails.name}
                            </p>
                        </div>
                    </div>
                    <div className="text-right flex-shrink-0 ml-2">
                        <p className="text-lg font-semibold text-orange-600">₹{internship.stipend.toLocaleString('en-IN')}/mo</p>
                        {/* AI Match Score with Revolving Border */}
                        <div className="relative mt-1 inline-block overflow-hidden rounded-lg p-px">
                            <span className="absolute inset-[-1000%] animate-border-spin bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#3B82F6_50%,#E2CBFF_100%)]"></span>
                            <div className="relative z-10 inline-flex items-center gap-1.5 rounded-[10px] bg-white px-2 py-1 text-xs">
                                <span className="text-slate-600">AI Match:</span>
                                <span className="font-bold text-sm text-blue-600">{internship.matchScore}%</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500 mt-3">
                    <MapPin size={14} />
                    <span>{internship.location}</span>
                </div>
            </div>
            
            {/* --- NEW: Conditional Rendering for the bottom bar --- */}
            {isAllocated ? (
                <Link href={`/ui/apply/${internship._id}`   }>
                <div className="bg-green-50 px-5 py-3 border-t border-green-200">
                    <div className="w-full text-center font-semibold text-green-800 flex items-center justify-center gap-2">
                        <CheckCircle size={18} />
                        <span>Allocated to You</span>
                    </div>
                </div>
                </Link>
            ) : (
                <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 mt-auto">
                    <Link href={`/ui/apply/${internship._id}`}>
                        <button className="w-full text-center font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-md py-2 transition-colors duration-300 flex items-center justify-center gap-2">
                            View Details <ArrowRight size={16} />
                        </button>
                    </Link>
                </div>
            )}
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
                const [profileRes, internshipsRes] = await Promise.all([
                    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/profile`, { headers: { 'Authorization': `Bearer ${token}` } }),
                    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/internships/matched`, { headers: { 'Authorization': `Bearer ${token}` } })
                ]);
                if (profileRes.status === 404) { router.push('/sign-up'); return; }
                if (!profileRes.ok) throw new Error('Failed to fetch user profile');
                const profileData = await profileRes.json();
                setUserProfile(profileData);
                if (!internshipsRes.ok) throw new Error('Failed to fetch matched internships');
                const internshipData = await internshipsRes.json();
                setMatchedInternships(internshipData.slice(0, 4));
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
                    <p className="text-slate-600 font-semibold">Finding Your Perfect Matches...</p>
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
                        <p className="text-slate-500 mt-1">
                            {userProfile.allocatedInternship 
                                ? "Congratulations on your placement! Here is your allocated internship."
                                : "Here are your top internship matches based on your profile."
                            }
                        </p>
                    </div>
                </header>
                <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200 text-center">
                            <div className="flex justify-center mb-4">
                                <Image 
                                    src={user?.imageUrl || "https://via.placeholder.com/150"} 
                                    alt={userProfile.fullName} 
                                    width={96} height={96}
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
                             <StatCard icon={<Mail size={22} className="text-purple-500"/>} label="Email" value={userProfile.email} />
                             <StatCard icon={<Users size={22} className="text-cyan-500"/>} label="Category" value={userProfile.category} />
                             <StatCard icon={<Monitor size={22} className="text-red-500"/>} label="Preferred Work Mode" value={userProfile.workMode} />
                        </div>
                    </div>
                    <div className="lg:col-span-2">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-blue-900">
                                {userProfile.allocatedInternship ? "Your Allocated Internship" : "Your Internship Matches"}
                            </h2>
                            <Link href="/ui/internships" className="font-semibold text-orange-600 hover:underline">View all</Link>
                        </div>
                        <div className="space-y-5">
                            {matchedInternships.length > 0 ? (
                                matchedInternships.map(internship => (
                                    <InternshipCard 
                                        key={internship._id} 
                                        internship={internship}
                                        // --- THE KEY LOGIC: Pass the allocation status to the card ---
                                        isAllocated={userProfile.allocatedInternship === internship._id}
                                    />
                                ))
                            ) : (
                                <div className="bg-white rounded-lg p-8 text-center border-dashed border-2 border-slate-300">
                                    <h3 className="text-lg font-semibold text-slate-700">No matches found yet.</h3>
                                    <p className="text-slate-500 mt-2">We are constantly adding new opportunities. Check back soon!</p>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
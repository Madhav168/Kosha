"use client";

import React from 'react';
import { motion } from "framer-motion";
import { 
    Briefcase, 
    MapPin, 
    Award, 
    FileText, 
    Edit, 
    Upload, 
    BarChart2,
    CheckCircle,
    ArrowRight
} from 'lucide-react';
import Link from 'next/link';

// --- MOCK DATA (Replace with actual data from your API) ---
const mockStudent = {
    name: "Aarav Sharma",
    profileCompletion: 75,
    degree: "B.Tech - Computer Science",
    topSkills: ["React", "Node.js", "MongoDB"],
    resumeUploaded: true,
};

const mockInternships = [
    { id: 1, title: "Frontend Developer Intern", company: "InnovateTech Solutions", location: "Bangalore, KA", stipend: "₹25,000/mo", matchScore: 92, type: "Top Match" },
    { id: 2, title: "Data Analyst Intern", company: "Data Insights Corp.", location: "Remote", stipend: "₹20,000/mo", matchScore: 88, type: "Recommended" },
    { id: 3, title: "Product Manager Intern", company: "NITI Aayog", location: "New Delhi, DL", stipend: "₹15,000/mo", matchScore: 85, type: "Govt. Opportunity" },
    { id: 4, title: "Backend Engineer Intern", company: "SecureCloud Services", location: "Hyderabad, TS", stipend: "₹22,000/mo", matchScore: 82, type: "Recommended" },
];
// --- END MOCK DATA ---

const StatCard = ({ icon, label, value }) => (
    <div className="bg-slate-100/70 rounded-lg p-4 flex items-center gap-4">
        <div className="bg-white p-3 rounded-full shadow-sm">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-xl font-bold text-blue-900">{value}</p>
        </div>
    </div>
);

const InternshipCard = ({ internship }) => {
    let tagColor = "bg-slate-200 text-slate-700";
    if (internship.type === "Top Match") tagColor = "bg-green-100 text-green-800";
    if (internship.type === "Govt. Opportunity") tagColor = "bg-orange-100 text-orange-800";

    return (
        <motion.div 
            whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)" }}
            className="bg-white rounded-lg border border-slate-200 overflow-hidden transition-all duration-300">
            <div className="p-5">
                <div className="flex justify-between items-start">
                    <div>
                        <p className={`text-xs font-semibold px-2 py-1 rounded-full ${tagColor}`}>{internship.type}</p>
                        <h3 className="text-lg font-bold text-blue-900 mt-2">{internship.title}</h3>
                        <p className="text-sm text-slate-600 flex items-center gap-2 mt-1"><Briefcase size={14} /> {internship.company}</p>
                    </div>
                    <div className="text-right flex-shrink-0 ml-4">
                        <p className="text-lg font-semibold text-orange-600">{internship.stipend}</p>
                        <p className="text-xs text-slate-500">Match: {internship.matchScore}%</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500 mt-3">
                    <MapPin size={14} />
                    <span>{internship.location}</span>
                </div>
            </div>
            <div className="bg-slate-50 px-5 py-3 border-t border-slate-200">
                <Link href={"/ui/apply"}>
                <button className="w-full text-center font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-md py-2 transition-colors duration-300 flex items-center justify-center gap-2">
                    View Details <ArrowRight size={16} />
                </button>
                </Link>
            </div>
        </motion.div>
    );
};


export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            <div className="max-w-7xl mx-auto p-4 md:p-8">
                
                {/* ## Header */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-blue-900">Welcome,<span className='text-orange-500'> {mockStudent.name}!</span></h1>
                        <p className="text-slate-500 mt-1">Here&apos;s your personalized internship portal. Let&apos;s find your perfect match.</p>
                    </div>
                </header>

                {/* ## Main Content Grid */}
                <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* ## Left Column: Profile & Actions */}
                    <div className="lg:col-span-1 space-y-8">
                        
                        {/* Profile Completion Card */}
                        <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
                            <h2 className="text-xl font-bold text-blue-900">Profile Status</h2>
                            <p className="text-sm text-slate-500 mt-1">Complete your profile to receive more accurate internship matches.</p>
                            
                            <div className="mt-4">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm font-semibold text-orange-600">Completion</span>
                                    <span className="text-sm font-bold text-blue-900">{mockStudent.profileCompletion}%</span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2.5">
                                    <motion.div 
                                        className="bg-gradient-to-r from-orange-400 to-orange-500 h-2.5 rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${mockStudent.profileCompletion}%` }}
                                        transition={{ duration: 1, ease: "easeInOut" }}
                                    />
                                </div>
                            </div>

                            <div className="mt-6 flex flex-col sm:flex-row gap-3">
                                <button className="flex-1 text-center font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-md py-2.5 px-4 transition-colors duration-300 flex items-center justify-center gap-2">
                                    <Edit size={16} /> Edit Profile
                                </button>
                                <button className="flex-1 text-center font-semibold border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-md py-2.5 px-4 transition-colors duration-300 flex items-center justify-center gap-2">
                                    {mockStudent.resumeUploaded ? <><CheckCircle size={16} className="text-green-600"/> View Resume</> : <><Upload size={16} /> Upload Resume</>}
                                </button>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="space-y-4">
                             <StatCard icon={<Briefcase size={22} className="text-orange-500"/>} label="Internships Applied" value={5} />
                             <StatCard icon={<BarChart2 size={22} className="text-blue-500"/>} label="Profile Views" value={12} />
                             <StatCard icon={<FileText size={22} className="text-green-500"/>} label="Assessments" value={2} />
                        </div>
                    </div>

                    {/* ## Right Column: Internship Matches */}
                    <div className="lg:col-span-2">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-blue-900">Your Internship Matches</h2>
                            <Link href="/ui/internships" className="font-semibold text-orange-600 hover:underline">View all</Link>
                        </div>
                        <div className="space-y-5">
                            {mockInternships.length > 0 ? (
                                mockInternships.map(internship => (
                                    <InternshipCard key={internship.id} internship={internship} />
                                ))
                            ) : (
                                <div className="bg-white rounded-lg p-8 text-center border-dashed border-2 border-slate-300">
                                    <h3 className="text-lg font-semibold text-slate-700">No matches found yet.</h3>
                                    <p className="text-slate-500 mt-2">Improve your profile for better recommendations.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
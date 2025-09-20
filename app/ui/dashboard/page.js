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
    ArrowRight,
    GraduationCap, 
    Target,        
    List,          
    Mail,          // Added for email stat
    Users,         // Added for category stat
    Monitor       // Added for work mode stat
} from 'lucide-react';
import Link from 'next/link';
// Import Clerk hooks
import { useUser } from '@clerk/nextjs'; // Make sure @clerk/nextjs is installed

// --- NEW MOCK DATA (Matches your userProfileSchema) ---
// This mock data is crucial for testing the UI without a live API call
const mockUserFromDB = {
    fullName: "Aarav Sharma",
    age: 22,
    gender: "Male",
    location: "Bangalore, KA",
    category: "General",
    email: "aarav.sharma@example.com", // This would ideally come from Clerk if not in DB
    degree: "Bachelor of Technology (B.Tech) - Computer Science",
    college: "Indian Institute of Technology, Bombay",
    gradYear: 2025,
    cgpa: 8.5,
    skills: ["React", "Node.js", "MongoDB", "Python", "Data Structures"],
    pastInternships: "Yes",
    internships: [
        { companyName: "InnovateTech", internRole: "SDE Intern", internDuration: 3 }
    ],
    domain: "Information Technology & Software Development",
    prefLocation: "Bangalore, KA",
    duration: "6 Months",
    workMode: "Hybrid"
};

const mockInternships = [
    { id: 1, title: "Frontend Developer Intern", company: "InnovateTech Solutions", location: "Bangalore, KA", stipend: "₹25,000/mo", matchScore: 92, type: "Top Match" },
    { id: 2, title: "Data Analyst Intern", company: "Data Insights Corp.", location: "Remote", stipend: "₹20,000/mo", matchScore: 88, type: "Recommended" },
    { id: 3, title: "Product Manager Intern", company: "NITI Aayog", location: "New Delhi, DL", stipend: "₹15,000/mo", matchScore: 85, type: "Govt. Opportunity" },
    { id: 4, title: "Backend Engineer Intern", company: "SecureCloud Services", location: "Hyderabad, TS", stipend: "₹22,000/mo", matchScore: 82, type: "Recommended" },
];
// --- END DATA ---

const StatCard = ({ icon, label, value }) => (
    <div className="bg-slate-100/70 rounded-lg p-4 flex items-center gap-4">
        <div className="bg-white p-3 rounded-full shadow-sm">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-500">{label}</p>
            {/* Added truncate for long values, and increased text size slightly */}
            <p className="text-lg font-bold text-blue-900 truncate">{value}</p>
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
    const { isLoaded, isSignedIn, user } = useUser();

    // Use mock data if Clerk user not loaded or not signed in
    const currentUser = isLoaded && isSignedIn ? {
        fullName: user.firstName + " " + user.lastName,
        email: user.primaryEmailAddress.emailAddress,
        imageUrl: user.imageUrl, // Get image from Clerk
        ...mockUserFromDB // Merge with mock data for other profile fields
    } : { ...mockUserFromDB, imageUrl: "https://via.placeholder.com/150" }; // Fallback with placeholder image

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            <div className="max-w-7xl mx-auto p-4 md:p-8">
                
                {/* ## Header */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-blue-900">Welcome, <span className='text-orange-500'>{currentUser.fullName}!</span></h1>
                        <p className="text-slate-500 mt-1">Here&apos;s your personalized internship portal. Let&apos;s find your perfect match.</p>
                    </div>
                </header>

                {/* ## Main Content Grid */}
                <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* ## Left Column: Profile Info & Stats */}
                    <div className="lg:col-span-1 space-y-8">
                        
                        {/* User Card with Picture and Basic Info */}
                        <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200 text-center">
                            <div className="flex justify-center mb-4">
                                {/* Displaying Clerk user's image */}
                                <img 
                                    src={currentUser.imageUrl} 
                                    alt={currentUser.fullName} 
                                    className="w-24 h-24 rounded-full object-cover border-4 border-orange-200 shadow-md"
                                />
                            </div>
                            <h2 className="text-xl font-bold text-blue-900">{currentUser.fullName}</h2>
                            <p className="text-sm text-slate-500">{currentUser.degree}</p>
                            <p className="text-xs text-slate-400 mt-1">{currentUser.college}</p>
                            
                            <div className="mt-6">
                                <Link href="/ui/profile" className='block'> {/* Placeholder link */}
                                    <button className="w-full text-center font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-md py-2.5 px-4 transition-colors duration-300 flex items-center justify-center gap-2">
                                        <FileText size={16} /> View Full Profile
                                    </button>
                                </Link>
                            </div>
                        </div>

                        {/* Quick Stats now show real data from the user profile */}
                        <div className="space-y-4">
                             <StatCard icon={<Mail size={22} className="text-purple-500"/>} label="Email" value={currentUser.email} />
                             <StatCard icon={<Users size={22} className="text-cyan-500"/>} label="Category" value={currentUser.category} />
                             <StatCard icon={<Monitor size={22} className="text-red-500"/>} label="Preferred Work Mode" value={currentUser.workMode} />
                        </div>
                    </div>

                    {/* ## Right Column: Internship Matches (UNCHANGED) */}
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
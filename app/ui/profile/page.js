"use client";

import React from 'react';
import { motion } from "framer-motion";
import { 
    User, Users, Mail, Phone, MapPin, Award, GraduationCap, 
    BookOpen, Calendar, Percent, Wrench, Briefcase, Clock, 
    Target, Monitor, Globe, Star
} from 'lucide-react';
import { useUser } from '@clerk/nextjs';

// --- MOCK DATA (This should be fetched from your API based on the logged-in user) ---
// It perfectly matches your userProfileSchema
const mockUserFromDB = {
    fullName: "Aarav Sharma",
    age: 22,
    gender: "Male",
    location: "Bangalore, KA",
    category: "General",
    email: "aarav.sharma@example.com", // This will be overridden by Clerk's data
    degree: "Bachelor of Technology (B.Tech) - Computer Science",
    college: "Indian Institute of Technology, Bombay",
    gradYear: 2025,
    cgpa: 8.5,
    skills: ["React", "Node.js", "MongoDB", "Python", "Data Structures", "TypeScript", "AWS", "Docker"],
    pastInternships: "Yes",
    internships: [
        { companyName: "InnovateTech Solutions", internRole: "SDE Intern", internDuration: 3 },
        { companyName: "Data Insights Corp.", internRole: "Data Analyst Intern", internDuration: 6 }
    ],
    domain: "Information Technology & Software Development",
    prefLocation: "Bangalore, KA",
    duration: "6 Months",
    workMode: "Hybrid"
};
// --- END MOCK DATA ---

// Reusable component for each section of the profile
const ProfileSection = ({ icon, title, children }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-lg shadow-md border border-slate-200 p-6"
    >
        <div className="flex items-center gap-3 mb-4">
            {icon}
            <h2 className="text-xl font-bold text-blue-900">{title}</h2>
        </div>
        <div className="border-t border-slate-200 pt-4">
            {children}
        </div>
    </motion.div>
);

// Reusable component for a single piece of information
const InfoItem = ({ icon, label, value }) => (
    <div className="flex items-start gap-4 py-2">
        <div className="text-orange-500 mt-1">{icon}</div>
        <div>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="font-semibold text-slate-800">{value}</p>
        </div>
    </div>
);

// Reusable component for a skill tag
const SkillTag = ({ skill }) => (
    <motion.div
        whileHover={{ scale: 1.1 }}
        className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full"
    >
        {skill}
    </motion.div>
);

export default function UserProfilePage() {
    const { isLoaded, isSignedIn, user } = useUser();

    // In a real app, you would fetch user data from your DB using the user.id
    // For now, we'll merge Clerk data with our mock DB data
    const profileData = {
        ...mockUserFromDB,
        fullName: isLoaded && isSignedIn ? user.fullName : mockUserFromDB.fullName,
        email: isLoaded && isSignedIn ? user.primaryEmailAddress.emailAddress : mockUserFromDB.email,
        imageUrl: isLoaded && isSignedIn ? user.imageUrl : "https://via.placeholder.com/150",
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="max-w-7xl mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* --- Left Column / Sticky Sidebar --- */}
                    <div className="lg:col-span-1 lg:sticky lg:top-8 h-fit">
                        <motion.div 
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white rounded-lg shadow-lg p-6 border border-slate-200 text-center"
                        >
                            <div className="flex justify-center mb-4">
                                <img 
                                    src={profileData.imageUrl} 
                                    alt={profileData.fullName} 
                                    className="w-28 h-28 rounded-full object-cover border-4 border-orange-200 shadow-md"
                                />
                            </div>
                            <h1 className="text-2xl font-bold text-blue-900">{profileData.fullName}</h1>
                            <p className="text-slate-500">{profileData.domain}</p>
                            <div className="border-t border-slate-200 my-4"></div>
                            <div className="space-y-3 text-left">
                                <InfoItem icon={<Mail size={18} />} label="Email" value={profileData.email} />
                                <InfoItem icon={<MapPin size={18} />} label="Current Location" value={profileData.location} />
                            </div>
                        </motion.div>
                    </div>

                    {/* --- Right Column / Main Content --- */}
                    <div className="lg:col-span-2 space-y-8">
                        
                        <ProfileSection icon={<User size={20} className="text-orange-500" />} title="Personal Information">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <InfoItem icon={<Calendar size={18} />} label="Age" value={`${profileData.age} Years`} />
                                <InfoItem icon={<Users size={18} />} label="Gender" value={profileData.gender} />
                                <InfoItem icon={<Award size={18} />} label="Social Category" value={profileData.category} />
                            </div>
                        </ProfileSection>
                        
                        <ProfileSection icon={<GraduationCap size={20} className="text-orange-500" />} title="Education">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <InfoItem icon={<BookOpen size={18} />} label="Degree" value={profileData.degree} />
                                <InfoItem icon={<Globe size={18} />} label="College" value={profileData.college} />
                                <InfoItem icon={<Calendar size={18} />} label="Graduation Year" value={profileData.gradYear} />
                                <InfoItem icon={<Percent size={18} />} label="CGPA" value={profileData.cgpa} />
                            </div>
                        </ProfileSection>

                        <ProfileSection icon={<Wrench size={20} className="text-orange-500" />} title="Skills & Experience">
                            <h3 className="font-semibold text-slate-600 mb-3">Technical Skills</h3>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {profileData.skills.map(skill => <SkillTag key={skill} skill={skill} />)}
                            </div>

                            {profileData.pastInternships === "Yes" && (
                                <>
                                    <h3 className="font-semibold text-slate-600 mb-3">Past Internships</h3>
                                    <div className="space-y-4">
                                        {profileData.internships.map((internship, index) => (
                                            <div key={index} className="p-3 bg-slate-50 rounded-md border border-slate-200">
                                                <p className="font-bold text-slate-800">{internship.internRole}</p>
                                                <p className="text-sm text-slate-600">{internship.companyName}</p>
                                                <p className="text-xs text-slate-500 mt-1">{internship.internDuration} Months</p>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </ProfileSection>

                        <ProfileSection icon={<Star size={20} className="text-orange-500" />} title="Internship Preferences">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <InfoItem icon={<Target size={18} />} label="Preferred Domain" value={profileData.domain} />
                                <InfoItem icon={<MapPin size={18} />} label="Preferred Location" value={profileData.prefLocation} />
                                <InfoItem icon={<Clock size={18} />} label="Preferred Duration" value={profileData.duration} />
                                <InfoItem icon={<Monitor size={18} />} label="Preferred Work Mode" value={profileData.workMode} />
                            </div>
                        </ProfileSection>

                    </div>
                </div>
            </div>
        </div>
    );
}

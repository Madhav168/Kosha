"use client";

import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import {
    User, Users, Mail, MapPin, Award, GraduationCap,
    BookOpen, Calendar, Percent, Wrench, Briefcase, Clock,
    Target, Monitor, Globe, Star, Loader2, Edit, Save, X
} from 'lucide-react';
import { useUser, useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import Select from 'react-select';
import Image from 'next/image';

// Import shared data and components
import { degrees, domains, categories, genders, durationOptions, workModeOptions } from '@/lib/formData';
import { skillOptions } from '@/lib/skills';
import LocationAutocomplete from '@/app/_components/LocationAutocomplete';

// --- Reusable Components for Display and Edit Modes ---

const ProfileSection = ({ title, sectionKey, editingSection, onEdit, onSave, onCancel, children }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-lg shadow-md border border-slate-200 p-6"
    >
        <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-xl font-bold text-blue-900">{title}</h2>
            {editingSection !== sectionKey ? (
                <button onClick={() => onEdit(sectionKey)} className="text-blue-600 hover:text-blue-800 p-1 rounded-full transition-colors"><Edit size={18} /></button>
            ) : (
                <div className="flex items-center gap-2">
                    <button onClick={onSave} className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md flex items-center gap-1.5 text-sm font-semibold transition-colors"><Save size={14} /> Save</button>
                    <button onClick={onCancel} className="bg-slate-200 hover:bg-slate-300 text-slate-700 p-1 rounded-full transition-colors"><X size={16} /></button>
                </div>
            )}
        </div>
        <div className="border-t border-slate-200 pt-4">
            {children}
        </div>
    </motion.div>
);

const InfoItem = ({ label, value }) => (
    <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="font-semibold text-slate-800 break-words">{value || 'Not specified'}</p>
    </div>
);

const EditInput = ({ label, name, value, onChange, type = 'text' }) => (
    <div>
        <label className="text-sm font-medium text-slate-600">{label}</label>
        <input
            type={type}
            name={name}
            value={value || ''}
            onChange={onChange}
            className="w-full mt-1 p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-orange-500 outline-none"
        />
    </div>
);

const EditSelect = ({ label, name, value, onChange, options }) => (
    <div>
        <label className="text-sm font-medium text-slate-600">{label}</label>
        <select
            name={name}
            value={value || ''}
            onChange={onChange}
            className="w-full mt-1 p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-orange-500 outline-none bg-white"
        >
            <option value="">Select...</option>
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    </div>
);

// --- Main Page Component ---

export default function UserProfilePage() {
    const { isLoaded, isSignedIn, user } = useUser();
    const { getToken, userId } = useAuth();
    const router = useRouter();

    const [profileData, setProfileData] = useState(null);
    const [editableData, setEditableData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editingSection, setEditingSection] = useState(null);

    useEffect(() => {
        const fetchUserProfile = async () => {
            if (!isLoaded || !isSignedIn || !userId) return;
            try {
                const token = await getToken();
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/profile`, {
                    headers: { 'Authorization': `Bearer ${token}` },
                });
                if (response.status === 404) { router.push('/sign-up'); return; }
                if (!response.ok) throw new Error('Failed to fetch profile');
                const data = await response.json();
                setProfileData(data);
                setEditableData(data);
            } catch (error) { console.error("Error fetching profile:", error); }
            finally { setLoading(false); }
        };
        fetchUserProfile();
    }, [isLoaded, isSignedIn, userId, getToken, router]);

    const handleEdit = (section) => {
        setEditingSection(section);
        setEditableData({ ...profileData });
    };

    const handleCancel = () => {
        setEditingSection(null);
        setEditableData(null);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditableData(prev => ({ ...prev, [name]: value }));
    };

    const handleNestedChange = (section, e) => {
        const { name, value } = e.target;
        setEditableData(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [name]: value
            }
        }));
    };

    const handleMultiSelectChange = (name, selectedOptions) => {
        const values = selectedOptions ? selectedOptions.map(opt => opt.value) : [];
        setEditableData(prev => ({ ...prev, [name]: values }));
    };

    const handleLocationChange = (value) => {
        setEditableData(prev => ({ ...prev, prefLocation: value }));
    };

    const handleSave = async () => {
        try {
            const token = await getToken();
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(editableData),
            });
            if (!response.ok) throw new Error('Failed to update profile');
            const updatedData = await response.json();
            setProfileData(updatedData);
            setEditingSection(null);
        } catch (error) {
            console.error("Error updating profile:", error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-orange-500 animate-spin" />
            </div>
        );
    }

    if (!profileData) return null;

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="max-w-7xl mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 lg:sticky lg:top-40 h-fit">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-lg shadow-lg p-6 border border-slate-200 text-center"
                        >
                            <Image
                                src={user?.imageUrl}
                                alt={profileData.fullName}
                                width={112}
                                height={112}
                                className="rounded-full object-cover border-4 border-orange-200 shadow-md mx-auto"
                            />
                            <h1 className="text-2xl font-bold text-blue-900">{profileData.fullName}</h1>
                            <p className="text-slate-500">{profileData.domain}</p>
                            <div className="border-t border-slate-200 my-4"></div>
                            <div className="space-y-3 text-left">
                                <InfoItem label="Email (from login)" value={profileData.email} />
                                <InfoItem label="Current Location" value={profileData.location} />
                            </div>
                        </motion.div>
                    </div>

                    <div className="lg:col-span-2 space-y-8">
                        <ProfileSection title="Personal Information" sectionKey="personal" {...{ editingSection, onEdit: handleEdit, onSave: handleSave, onCancel: handleCancel }}>
                            {editingSection === 'personal' ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <EditInput label="Full Name" name="fullName" value={editableData.fullName} onChange={handleChange} />
                                    <EditInput label="Age" name="age" type="number" value={editableData.age} onChange={handleChange} />
                                    <EditSelect label="Gender" name="gender" value={editableData.gender} onChange={handleChange} options={genders} />
                                    <EditSelect label="Social Category" name="category" value={editableData.category} onChange={handleChange} options={categories} />
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <InfoItem label="Age" value={`${profileData.age} Years`} />
                                    <InfoItem label="Gender" value={profileData.gender} />
                                    <InfoItem label="Social Category" value={profileData.category} />
                                </div>
                            )}
                        </ProfileSection>

                        <ProfileSection title="Education" sectionKey="education" {...{ editingSection, onEdit: handleEdit, onSave: handleSave, onCancel: handleCancel }}>
                            {editingSection === 'education' ? (
                                // --- EDIT MODE ---
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-md font-semibold text-orange-500 mb-2">Higher Education</h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <EditSelect label="Degree" name="degree" value={editableData.degree} onChange={handleChange} options={degrees} />
                                            <EditInput label="College" name="college" value={editableData.college} onChange={handleChange} />
                                            <EditInput label="Graduation Year" name="gradYear" type="number" value={editableData.gradYear} onChange={handleChange} />
                                            <EditInput label="CGPA" name="cgpa" type="number" value={editableData.cgpa} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-md font-semibold text-orange-500 mb-2">Class 12th / Diploma</h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <EditInput label="School Name" name="schoolName" value={editableData.twelfth?.schoolName} onChange={(e) => handleNestedChange('twelfth', e)} />
                                            <EditInput label="Board" name="board" value={editableData.twelfth?.board} onChange={(e) => handleNestedChange('twelfth', e)} />
                                            <EditInput label="Percentage" name="percentage" type="number" value={editableData.twelfth?.percentage} onChange={(e) => handleNestedChange('twelfth', e)} />
                                            <EditInput label="Passing Year" name="year" type="number" value={editableData.twelfth?.year} onChange={(e) => handleNestedChange('twelfth', e)} />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-md font-semibold text-orange-500 mb-2">Class 10th</h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <EditInput label="School Name" name="schoolName" value={editableData.tenth?.schoolName} onChange={(e) => handleNestedChange('tenth', e)} />
                                            <EditInput label="Board" name="board" value={editableData.tenth?.board} onChange={(e) => handleNestedChange('tenth', e)} />
                                            <EditInput label="Percentage" name="percentage" type="number" value={editableData.tenth?.percentage} onChange={(e) => handleNestedChange('tenth', e)} />
                                            <EditInput label="Passing Year" name="year" type="number" value={editableData.tenth?.year} onChange={(e) => handleNestedChange('tenth', e)} />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                // --- DISPLAY MODE ---
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-md font-semibold text-orange-500 mb-2">Higher Education</h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <InfoItem label="Degree" value={profileData.degree} />
                                            <InfoItem label="College" value={profileData.college} />
                                            <InfoItem label="Graduation Year" value={profileData.gradYear} />
                                            <InfoItem label="CGPA" value={profileData.cgpa} />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-md font-semibold text-orange-500 mb-2">Class 12th / Diploma</h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <InfoItem label="School Name" value={profileData.twelfth?.schoolName} />
                                            <InfoItem label="Board" value={profileData.twelfth?.board} />
                                            <InfoItem label="Percentage" value={`${profileData.twelfth?.percentage}%`} />
                                            <InfoItem label="Passing Year" value={profileData.twelfth?.year} />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-md font-semibold text-orange-500 mb-2">Class 10th</h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <InfoItem label="School Name" value={profileData.tenth?.schoolName} />
                                            <InfoItem label="Board" value={profileData.tenth?.board} />
                                            <InfoItem label="Percentage" value={`${profileData.tenth?.percentage}%`} />
                                            <InfoItem label="Passing Year" value={profileData.tenth?.year} />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </ProfileSection>

                        <ProfileSection title="Skills & Experience" sectionKey="skills" {...{ editingSection, onEdit: handleEdit, onSave: handleSave, onCancel: handleCancel }}>
                            {editingSection === 'skills' ? (
                                <Select
                                    isMulti
                                    options={skillOptions}
                                    placeholder="Select your skills..."
                                    value={editableData.skills.map(skill => ({ value: skill, label: skill }))}
                                    onChange={(opts) => handleMultiSelectChange('skills', opts)}
                                />
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {profileData.skills.map(skill => <span key={skill} className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">{skill}</span>)}
                                </div>
                            )}
                        </ProfileSection>

                        <ProfileSection title="Internship Preferences" sectionKey="preferences" {...{ editingSection, onEdit: handleEdit, onSave: handleSave, onCancel: handleCancel }}>
                            {editingSection === 'preferences' ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <EditSelect label="Preferred Domain" name="domain" value={editableData.domain} onChange={handleChange} options={domains} />
                                    <LocationAutocomplete id="prefLocation" label="Preferred Location" value={editableData.prefLocation} onChange={handleLocationChange} />
                                    <EditSelect label="Preferred Duration" name="duration" value={editableData.duration} onChange={handleChange} options={durationOptions} />
                                    <EditSelect label="Preferred Work Mode" name="workMode" value={editableData.workMode} onChange={handleChange} options={workModeOptions} />
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <InfoItem label="Preferred Domain" value={profileData.domain} />
                                    <InfoItem label="Preferred Location" value={profileData.prefLocation} />
                                    <InfoItem label="Preferred Duration" value={profileData.duration} />
                                    <InfoItem label="Preferred Work Mode" value={profileData.workMode} />
                                </div>
                            )}
                        </ProfileSection>
                    </div>
                </div>
            </div>
        </div>
    );
}
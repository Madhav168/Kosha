"use client";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, BookOpen, Wrench, MapPin, Check, ChevronDown, Loader2 } from 'lucide-react';
import LocationAutocomplete from "../_components/LocationAutocomplete";
import Select from 'react-select';
import { skillOptions } from '../../lib/skills';
import { degrees, domains, categories, genders, pastInternshipsOptions, durationOptions, workModeOptions } from '@/lib/formData';
import { toast } from "sonner";

// --- Reusable Input Component with Perfected Floating Label ---
// --- UPDATED: Reusable Input Component with Error Message Display ---
const FloatingLabelInput = ({ id, label, type = "text", value, onChange, error, children }) => {
    // An error now exists if the 'error' prop is a non-empty string
    const isError = !!error;
    const isSelect = type === 'select';
    const hasValue = value && value !== '';
    const isFloating = isSelect ? hasValue : value !== undefined && value !== '';

    return (
        // Added a bottom margin to make space for the error message
        <div className="relative mb-4">
            <label
                htmlFor={id}
                className={`absolute left-0 transition-all duration-300 pointer-events-none ${isError ? 'text-red-500' : 'text-slate-500'} 
                             ${isFloating ? 'top-0 text-xs text-blue-800' : 'top-1/2 -translate-y-1/2'}`}
            >
                {label} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
                {isSelect ? (
                    <>
                        <select
                            id={id}
                            name={id}
                            value={value || ''}
                            onChange={onChange}
                            className={`w-full appearance-none pl-3 pr-8 py-2 bg-transparent border-b-2 outline-none transition-colors ${isError ? 'border-red-500' : 'border-slate-200 focus:border-orange-500'}`}
                        >
                            {children}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
                    </>
                ) : (
                    <input
                        type={type} id={id} name={id} value={value || ''} onChange={onChange}
                        className={`w-full px-3 py-2 bg-transparent border-b-2 outline-none transition-colors ${isError ? 'border-red-500' : 'border-slate-200 focus:border-orange-500'}`}
                    />
                )}
            </div>
            {/* --- NEW: Error message display with animation --- */}
            <AnimatePresence>
                {error && (
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-red-600 text-xs mt-1 font-medium absolute"
                    >
                        {error}
                    </motion.p>
                )}
            </AnimatePresence>
        </div>
    );
};

// --- Form Step Components ---
const Step1_Personal = ({ data, onChange, errors }) => (
    <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.5, ease: "easeInOut" }}>
        <h2 className="text-2xl font-bold text-blue-900 mb-6">Personal Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            <FloatingLabelInput id="fullName" label="Full Name" value={data.fullName} onChange={onChange} error={errors.fullName} />
            <FloatingLabelInput id="age" label="Age" type="number" value={data.age} onChange={onChange} error={errors.age} />
            <FloatingLabelInput id="gender" label="Gender" type="select" value={data.gender} onChange={onChange} error={errors.gender}>
                <option value=""></option>
                {genders.map(g => <option key={g} value={g}>{g}</option>)}
            </FloatingLabelInput>
            <LocationAutocomplete id="location" label="City, State" value={data.location} onChange={(value) => onChange({ target: { id: 'location', value } })} error={errors.location} />
            <FloatingLabelInput id="category" label="Social Category" type="select" value={data.category} onChange={onChange} error={errors.category}>
                <option value=""></option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </FloatingLabelInput>
        </div>
    </motion.div>
);

// In app/sign-up/page.js
const Step2_Education = ({ data, onChange, errors }) => (
    <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.5, ease: "easeInOut" }}>
        <h2 className="text-2xl font-bold text-blue-900 mb-6">Education Details</h2>

        {/* --- Higher Education Section --- */}
        <div className="mb-8">
            <h3 className="text-lg font-semibold text-slate-700 mb-4 border-b pb-2">Higher Education</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <FloatingLabelInput id="degree" label="Degree / Discipline" type="select" value={data.degree} onChange={onChange} error={errors.degree}>
                    <option value=""></option>{degrees.map(d => <option key={d} value={d}>{d}</option>)}
                </FloatingLabelInput>
                <FloatingLabelInput id="college" label="College / Institute Name" value={data.college} onChange={onChange} error={errors.college} />
                <FloatingLabelInput id="gradYear" label="Graduation Year" type="number" value={data.gradYear} onChange={onChange} error={errors.gradYear} />
                <FloatingLabelInput id="cgpa" label="CGPA in Percentage" type="number" value={data.cgpa} onChange={onChange} error={errors.cgpa} />
            </div>
        </div>

        {/* --- Class 12th / Diploma Section --- */}
        <div className="mb-8">
            <h3 className="text-lg font-semibold text-slate-700 mb-4 border-b pb-2">Class 12th / Diploma</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <FloatingLabelInput id="twelfthSchool" label="School / College Name" value={data.twelfthSchool} onChange={onChange} error={errors.twelfthSchool} />
                <FloatingLabelInput id="twelfthBoard" label="Board (e.g., CBSE, ICSE)" value={data.twelfthBoard} onChange={onChange} error={errors.twelfthBoard} />
                <FloatingLabelInput id="twelfthPercentage" label="Score in Percentage" type="number" value={data.twelfthPercentage} onChange={onChange} error={errors.twelfthPercentage} />
                <FloatingLabelInput id="twelfthYear" label="Passing Year" type="number" value={data.twelfthYear} onChange={onChange} error={errors.twelfthYear} />
            </div>
        </div>

        {/* --- Class 10th Section --- */}
        <div>
            <h3 className="text-lg font-semibold text-slate-700 mb-4 border-b pb-2">Class 10th</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <FloatingLabelInput id="tenthSchool" label="School Name" value={data.tenthSchool} onChange={onChange} error={errors.tenthSchool} />
                <FloatingLabelInput id="tenthBoard" label="Board (e.g., CBSE, ICSE)" value={data.tenthBoard} onChange={onChange} error={errors.tenthBoard} />
                <FloatingLabelInput id="tenthPercentage" label="Score in Percentage" type="number" value={data.tenthPercentage} onChange={onChange} error={errors.tenthPercentage} />
                <FloatingLabelInput id="tenthYear" label="Passing Year" type="number" value={data.tenthYear} onChange={onChange} error={errors.tenthYear} />
            </div>
        </div>
    </motion.div>
);

const Step3_Skills = ({ data, onChange, errors }) => {
    const numInternships = data.numInternships || 0;

    // Custom handler to format data from react-select for your main state
    const handleSkillsChange = (selectedOptions) => {
        const skillValues = selectedOptions ? selectedOptions.map(option => option.value) : [];
        // This creates a fake event object to work with your existing `handleInputChange`
        onChange({ target: { id: 'skills', value: skillValues } });
    };

    // Custom styles to make react-select match your floating label theme
    const customStyles = {
        control: (provided, state) => ({
            ...provided,
            border: 'none',
            borderBottom: state.isFocused ? '2px solid #F97316' : `2px solid ${errors.skills ? '#ef4444' : '#e2e8f0'}`,
            boxShadow: 'none',
            borderRadius: 0,
            '&:hover': {
                borderBottom: '2px solid #F97316',
            }
        }),
        multiValue: (provided) => ({
            ...provided,
            backgroundColor: '#dbeafe', // Tailwind's blue-100
        }),
        multiValueLabel: (provided) => ({
            ...provided,
            color: '#1e40af', // Tailwind's blue-800
        }),
    };

    return (
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.5, ease: "easeInOut" }}>
            <h2 className="text-2xl font-bold text-blue-900 mb-6">Skills & Experience</h2>
            <div className="space-y-6"> {/* Increased spacing for better look */}

                {/* --- REPLACEMENT FOR SKILLS INPUT --- */}
                <div className="relative pt-4">
                    <label className={`absolute top-0 left-0 text-xs ${errors.skills ? 'text-red-500' : 'text-blue-800'}`}>
                        Technical Skills <span className="text-red-500">*</span>
                    </label>
                    <Select
                        id="skills"
                        instanceId="skills-select"
                        isMulti
                        options={skillOptions}
                        styles={customStyles}
                        placeholder="Type to search and select skills..."
                        // Convert the data array back to the format react-select needs
                        value={data.skills ? data.skills.map(skill => ({ value: skill, label: skill })) : []}
                        onChange={handleSkillsChange}
                    />
                </div>
                {/* --- END REPLACEMENT --- */}

                <FloatingLabelInput id="pastInternships" label="Past Internships" type="select" value={data.pastInternships} onChange={onChange} error={errors.pastInternships}>
                    <option value=""></option>
                    {pastInternshipsOptions.map(o => <option key={o} value={o}>{o}</option>)}
                </FloatingLabelInput>

                <AnimatePresence>
                    {data.pastInternships === 'Yes' && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                            <FloatingLabelInput id="numInternships" label="How many?" type="select" value={data.numInternships} onChange={onChange} error={errors.numInternships}>
                                <option value=""></option><option value="1">1</option><option value="2">2</option><option value="3">3</option>
                            </FloatingLabelInput>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.div layout className="space-y-6">
                    <AnimatePresence>
                        {Array.from({ length: numInternships }).map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-4 border border-slate-200 rounded-lg space-y-4"
                            >
                                <h3 className="font-semibold text-blue-800">Internship #{i + 1}</h3>
                                <FloatingLabelInput id={`companyName${i}`} label="Company Name" value={data[`companyName${i}`]} onChange={onChange} error={errors[`companyName${i}`]} />
                                <FloatingLabelInput id={`internRole${i}`} label="Role / Position" value={data[`internRole${i}`]} onChange={onChange} error={errors[`internRole${i}`]} />
                                <FloatingLabelInput id={`internDuration${i}`} label="Duration (in months)" type="number" value={data[`internDuration${i}`]} onChange={onChange} error={errors[`internDuration${i}`]} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </motion.div>
    );
};

const Step4_Preferences = ({ data, onChange, errors }) => (
    <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.5, ease: "easeInOut" }}>
        <h2 className="text-2xl font-bold text-blue-900 mb-6">Internship Preferences</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            <FloatingLabelInput id="domain" label="Preferred Domain" type="select" value={data.domain} onChange={onChange} error={errors.domain}>
                <option value=""></option>{domains.map(d => <option key={d} value={d}>{d}</option>)}
            </FloatingLabelInput>
            <LocationAutocomplete
                id="prefLocation"
                label="Preferred Location"
                value={data.prefLocation}
                onChange={(value) => onChange({ target: { id: 'prefLocation', value } })}
                error={errors.prefLocation}
            />
            <FloatingLabelInput id="duration" label="Preferred Duration" type="select" value={data.duration} onChange={onChange} error={errors.duration}>
                <option value=""></option>
                {durationOptions.map(d => <option key={d} value={d}>{d}</option>)}
            </FloatingLabelInput>
            <FloatingLabelInput id="workMode" label="Work Mode" type="select" value={data.workMode} onChange={onChange} error={errors.workMode}>
                <option value=""></option>
                {workModeOptions.map(w => <option key={w} value={w}>{w}</option>)}
            </FloatingLabelInput>
        </div>
    </motion.div>
);

// --- Main Page Component ---
export default function ProfilePage() {
    const { getToken } = useAuth();
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({});
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const steps = [
        { number: 1, icon: User, title: "Personal", fields: ['fullName', 'age', 'gender', 'location', 'category'] },
        { number: 2, icon: BookOpen, title: "Education", fields: ['degree', 'college', 'gradYear', 'cgpa', 'twelfthSchool', 'twelfthBoard', 'twelfthPercentage', 'twelfthYear', 'tenthSchool', 'tenthBoard', 'tenthPercentage', 'tenthYear'] },
        { number: 3, icon: Wrench, title: "Skills", fields: ['skills', 'pastInternships'] },
        { number: 4, icon: MapPin, title: "Preferences", fields: ['domain', 'prefLocation', 'duration', 'workMode'] },
    ];

    // Clear internship details if user changes from 'Yes' to 'No'
    useEffect(() => {
        if (formData.pastInternships === 'No') {
            // Use a functional update to avoid adding 'formData' as a dependency
            setFormData(currentFormData => {
                const newFormData = { ...currentFormData };
                delete newFormData.numInternships;
                for (let i = 0; i < 3; i++) {
                    delete newFormData[`companyName${i}`];
                    delete newFormData[`internRole${i}`];
                    delete newFormData[`internDuration${i}`];
                }
                return newFormData;
            });
        }
    }, [formData.pastInternships]);

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
        if (errors[id]) { setErrors(prev => ({ ...prev, [id]: false })); }
    };

    const validateStep = () => {
        const currentFields = steps[currentStep - 1].fields;
        const newErrors = {};
        let isValid = true;

        // --- Part 1: Check for empty required fields ---
        currentFields.forEach(field => {
            if (!formData[field] || (Array.isArray(formData[field]) && formData[field].length === 0)) {
                newErrors[field] = "This field is required.";
                isValid = false;
            }
        });

        // --- Part 2: Perform specific validations ONLY if the field is not empty ---

        // Age validation (only on Step 1)
        if (currentStep === 1 && formData.age) {
            const age = parseInt(formData.age, 10);
            if (isNaN(age) || age < 21 || age > 24) {
                newErrors.age = "Not eligible. Age must be between 21 and 24.";
                isValid = false;
            }
        }

        // Past internship validation (only on Step 3)
        if (currentStep === 3 && formData.pastInternships === 'Yes') {
            if (!formData.numInternships) {
                newErrors.numInternships = "Please select a number.";
                isValid = false;
            }
            for (let i = 0; i < (formData.numInternships || 0); i++) {
                if (!formData[`companyName${i}`]) { newErrors[`companyName${i}`] = "Required"; isValid = false; }
                if (!formData[`internRole${i}`]) { newErrors[`internRole${i}`] = "Required"; isValid = false; }
                if (!formData[`internDuration${i}`]) { newErrors[`internDuration${i}`] = "Required"; isValid = false; }
            }
        }

        setErrors(newErrors);
        return isValid;
    };

    const nextStep = () => { if (validateStep()) { setCurrentStep(prev => Math.min(prev + 1, steps.length)); } };
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    // START: MODIFIED FUNCTION
    // REPLACE your entire handleSubmit function with this one
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateStep()) {
            setIsLoading(true);
            try {
                const token = await getToken(); // Get the auth token from Clerk

                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/profile`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`, // Attach the token
                    },
                    body: JSON.stringify(formData),
                });

                // Check for server-side errors first
                if (!response.ok) {
                    const result = await response.json();
                    // Throw an error to be caught by the catch block
                    throw new Error(result.message || 'An unknown server error occurred.');
                }

                const result = await response.json();
                console.log("Form Submitted Successfully:", result);

                // --- THIS IS THE CHANGE ---
                // Display a success toast instead of an alert
                toast.success("Profile created successfully!", {
                    description: "You are now being redirected to your dashboard.",
                });

                // Redirect after a short delay so the user can see the toast
                setTimeout(() => {
                    router.push('/ui/dashboard');
                }, 1500); // 1.5 second delay

            } catch (error) {
                console.error("Submission failed:", error);
                // --- THIS IS THE OTHER CHANGE ---
                // Display an error toast instead of an alert
                toast.error("Submission Failed", {
                    description: error.message || "Please check your details and try again.",
                });
            } finally {
                // --- NEW: Set loading to false when the request completes (success or error) ---
                setIsLoading(false); // <-- ADD THIS LINE
            }
        }
    };
    // END: MODIFIED FUNCTION

    return (
        <main className="bg-gradient-to-b from-blue-50 via-white to-orange-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-3xl mx-auto">
                <div className="mb-8">
                    <div className="relative h-2 bg-slate-200 rounded-full">
                        <motion.div className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-500 to-orange-400 rounded-full" initial={{ width: '0%' }} animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }} transition={{ duration: 0.5, ease: "easeInOut" }} />
                    </div>
                    <div className="flex justify-between mt-2">
                        {steps.map(step => (
                            <motion.div key={step.number} className={`flex items-center gap-2 text-sm transition-colors ${currentStep >= step.number ? 'text-orange-600 font-semibold' : 'text-slate-400'}`} animate={{ scale: currentStep === step.number ? 1.1 : 1 }} transition={{ type: 'spring', stiffness: 300 }}>
                                <step.icon size={16} />{step.title}
                            </motion.div>
                        ))}
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 overflow-hidden">
                    <AnimatePresence mode="wait">
                        {currentStep === 1 && <Step1_Personal key={1} data={formData} onChange={handleInputChange} errors={errors} />}
                        {currentStep === 2 && <Step2_Education key={2} data={formData} onChange={handleInputChange} errors={errors} />}
                        {currentStep === 3 && <Step3_Skills key={3} data={formData} onChange={handleInputChange} errors={errors} />}
                        {currentStep === 4 && <Step4_Preferences key={4} data={formData} onChange={handleInputChange} errors={errors} />}
                    </AnimatePresence>
                    <div className="mt-10 flex justify-between items-center">
                        <motion.button onClick={prevStep} disabled={currentStep === 1} className="px-6 py-2 rounded-md font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition disabled:opacity-50 disabled:cursor-not-allowed" whileTap={{ scale: 0.95 }}>Back</motion.button>
                        <AnimatePresence mode="wait">
                            {currentStep < steps.length ? (
                                <motion.button key="next" onClick={nextStep} className="px-6 py-2 rounded-md font-semibold text-white bg-blue-900 hover:bg-blue-800 transition" whileTap={{ scale: 0.95 }} animate={Object.keys(errors).length > 0 ? { x: [0, -5, 5, -5, 5, 0] } : {}} transition={{ duration: 0.4 }}>Next</motion.button>
                            ) : (
                                <motion.button
                                    key="submit"
                                    onClick={handleSubmit}
                                    disabled={isLoading} 
                                    className="px-6 py-2 rounded-md font-semibold text-white bg-orange-500 hover:bg-orange-600 transition flex items-center gap-2 disabled:bg-slate-400 disabled:cursor-not-allowed" // <-- ADD disabled styles
                                    whileTap={{ scale: 0.95 }}
                                    animate={Object.keys(errors).length > 0 ? { x: [0, -5, 5, -5, 5, 0] } : {}}
                                    transition={{ duration: 0.4 }}
                                >
                                    {isLoading ? ( 
                                        <>
                                            <Loader2 className="animate-spin h-4 w-4" />
                                            <span>Submitting...</span>
                                        </>
                                    ) : (
                                        <>
                                            Submit Profile <Check size={18} />
                                        </>
                                    )}
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </main>
    );
}
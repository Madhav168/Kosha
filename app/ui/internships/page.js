"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, Search, X, SlidersHorizontal, ArrowRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import SmartPagination from '@/components/ui/SmartPagination'; // <-- IMPORT THE NEW COMPONENT

// Data is fetched, but we can keep the categories list here for the filter UI
const categories = [
    "Information Technology & Software Development", "Finance, Banking & Insurance", "Marketing & Sales",
    "Human Resources (HR)", "Operations & Supply Chain", "Healthcare & Pharmaceuticals",
    "Government & Public Policy", "Media, Entertainment & Journalism",
    "Core Engineering (Mechanical, Civil, Electrical)", "Education & Ed-Tech",
    "Data Science & Analytics", "Other"
];

// --- Reusable Components ---
const InternshipCard = ({ internship }) => (
    <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-lg border border-slate-200 overflow-hidden group h-full flex flex-col"
    >
        <div className="p-5 flex-grow">
            {/* --- NEW: Flex container for logo and title --- */}
            <div className="flex items-start gap-4">
                <img 
                    src={internship.companyDetails.logoUrl} 
                    alt={`${internship.companyDetails.name} logo`}
                    className="h-12 w-12 rounded-md object-cover border border-slate-200 flex-shrink-0"
                />
                <div className="flex-grow">
                    <h3 className="text-lg font-bold text-blue-900 group-hover:text-orange-600 transition-colors leading-tight">{internship.role}</h3>
                    <p className="text-sm text-slate-600 flex items-center gap-1.5 mt-1">
                        <Briefcase size={14} /> 
                        {internship.companyDetails.name}
                    </p>
                </div>
            </div>

            {/* --- Details section with more spacing --- */}
            <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-500">
                    <MapPin size={14} />
                    <span>{internship.location}</span>
                </div>
                <p className="text-md font-semibold text-green-700 pt-1">
                    ₹{internship.stipend.toLocaleString('en-IN')}/month
                </p>
            </div>
        </div>
        
        <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 mt-auto">
            <Link href={`/ui/apply/${internship._id}`}>
                <button className="w-full text-center font-semibold text-blue-800 hover:text-orange-600 rounded-md py-2 transition-colors duration-300 flex items-center justify-center gap-2">
                    View Details <ArrowRight size={16} />
                </button>
            </Link>
        </div>
    </motion.div>
);


export default function InternshipsPage() {
    const [allInternships, setAllInternships] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    useEffect(() => {
        const fetchInternships = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/internships`);
                if (!response.ok) throw new Error('Failed to fetch internships');
                const data = await response.json();
                setAllInternships(data);
            } catch (error) {
                console.error("Error fetching internships:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchInternships();
    }, []);

    const filteredInternships = React.useMemo(() => {
        let results = allInternships;
        if (selectedCategory !== 'All') {
            results = results.filter(internship => internship.companyDetails.industry === selectedCategory);
        }
        if (searchTerm) {
            const lowercasedTerm = searchTerm.toLowerCase();
            results = results.filter(internship =>
                internship.role.toLowerCase().includes(lowercasedTerm) ||
                internship.companyDetails.name.toLowerCase().includes(lowercasedTerm) ||
                internship.requiredSkills.some(skill => skill.toLowerCase().includes(lowercasedTerm))
            );
        }
        return results;
    }, [searchTerm, selectedCategory, allInternships]);
    
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, selectedCategory]);

    const pageCount = Math.ceil(filteredInternships.length / itemsPerPage);
    const currentItems = filteredInternships.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const FilterSidebar = () => (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 h-fit">
            <h3 className="text-xl font-bold text-blue-900">Categories</h3>
            <ul className="mt-4 space-y-2">
                <li key="all"><button onClick={() => setSelectedCategory('All')} className={`w-full text-left p-2 rounded-md text-sm transition-colors ${selectedCategory === 'All' ? 'bg-orange-100 text-orange-700 font-semibold' : 'text-slate-600 hover:bg-slate-100'}`}>All Internships</button></li>
                {categories.map(category => (<li key={category}><button onClick={() => setSelectedCategory(category)} className={`w-full text-left p-2 rounded-md text-sm transition-colors ${selectedCategory === category ? 'bg-orange-100 text-orange-700 font-semibold' : 'text-slate-600 hover:bg-slate-100'}`}>{category}</button></li>))}
            </ul>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50/50 via-white to-orange-50/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8">
                    
                    <aside className="hidden lg:block lg:col-span-1 lg:sticky lg:top-40 h-fit">
                       <FilterSidebar />
                    </aside>

                    <main className="lg:col-span-3">
                        <div className="mb-8">
                            <h1 className="text-4xl font-extrabold text-blue-900 tracking-tight">
                                Browse <span className="text-orange-600">Internships</span>
                            </h1>
                            <p className="mt-2 text-lg text-slate-500">Find your next opportunity from thousands of government and private sector listings.</p>
                            <div className="mt-6 max-w-2xl relative">
                                <input type="text" placeholder="Search by role, company, or skill..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-10 py-3 rounded-full border-2 border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"/>
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                {searchTerm && (<button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X className="h-5 w-5" /></button>)}
                            </div>
                        </div>

                        <div className="lg:hidden mb-6">
                            <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="w-full flex items-center justify-center gap-2 p-3 bg-white rounded-lg shadow-sm border border-slate-200 font-semibold text-blue-900">
                                <SlidersHorizontal size={18} />
                                {selectedCategory === 'All' ? 'Filter by Category' : selectedCategory}
                            </button>
                            <AnimatePresence>
                            {isFilterOpen && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden mt-2"><FilterSidebar /></motion.div>)}
                            </AnimatePresence>
                        </div>
                        
                        <div className="flex justify-between items-center mb-4">
                            <p className="font-semibold text-slate-700">Showing <span className="text-orange-600">{currentItems.length}</span> of <span className="text-blue-900">{filteredInternships.length}</span> results</p>
                        </div>
                        
                        {loading ? (
                             <div className="flex justify-center items-center h-64"><Loader2 className="w-12 h-12 text-orange-500 animate-spin" /></div>
                        ) : (
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <AnimatePresence>
                                    {currentItems.length > 0 ? (
                                        currentItems.map(internship => (<InternshipCard key={internship._id} internship={internship} />))
                                    ) : (
                                        <div className="md:col-span-2 bg-white rounded-lg p-8 text-center border-dashed border-2 border-slate-300">
                                            <h3 className="text-lg font-semibold text-slate-700">No internships match your criteria.</h3>
                                            <p className="text-slate-500 mt-2">Try adjusting your search or filters.</p>
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}
                        
                        {/* <!-- USE THE NEW COMPONENT --> */}
                        <SmartPagination 
                            currentPage={currentPage}
                            totalPages={pageCount}
                            onPageChange={setCurrentPage}
                        />
                    </main>
                </div>
            </div>
        </div>
    );
}

"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, Search, X, SlidersHorizontal, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

// --- DATA (Assume this could be a much larger list from an API) ---
const categories = [
    "Information Technology & Software Development", "Finance, Banking & Insurance", "Marketing & Sales",
    "Human Resources (HR)", "Operations & Supply Chain", "Healthcare & Pharmaceuticals",
    "Government & Public Policy", "Media, Entertainment & Journalism",
    "Core Engineering (Mechanical, Civil, Electrical)", "Education & Ed-Tech",
    "Data Science & Analytics", "Other"
];

const mockAllInternships = [
    // Page 1
    { id: 1, title: "Frontend Developer Intern", company: "InnovateTech Solutions", location: "Bangalore, KA", stipend: "₹25,000/mo", category: "Information Technology & Software Development" },
    { id: 2, title: "Data Analyst Intern", company: "Data Insights Corp.", location: "Remote", stipend: "₹20,000/mo", category: "Data Science & Analytics" },
    { id: 3, title: "Public Policy Research Intern", company: "NITI Aayog", location: "New Delhi, DL", stipend: "₹15,000/mo", category: "Government & Public Policy" },
    { id: 4, title: "Backend Engineer Intern", company: "SecureCloud Services", location: "Hyderabad, TS", stipend: "₹22,000/mo", category: "Information Technology & Software Development" },
    { id: 5, title: "Digital Marketing Intern", company: "Growthify Agency", location: "Mumbai, MH", stipend: "₹18,000/mo", category: "Marketing & Sales" },
    { id: 6, title: "HR Generalist Intern", company: "PeopleFirst HR", location: "Pune, MH", stipend: "₹16,000/mo", category: "Human Resources (HR)" },
    // Page 2
    { id: 7, title: "Investment Banking Intern", company: "Capital Gains Inc.", location: "Mumbai, MH", stipend: "₹30,000/mo", category: "Finance, Banking & Insurance" },
    { id: 8, title: "Mechanical Engineering Intern", company: "Bharat Heavy Electricals Limited", location: "Bhopal, MP", stipend: "₹12,000/mo", category: "Core Engineering (Mechanical, Civil, Electrical)" },
    { id: 9, title: "Content Writing Intern", company: "The Daily Chronicle", location: "Remote", stipend: "₹15,000/mo", category: "Media, Entertainment & Journalism" },
    { id: 10, title: "Supply Chain Intern", company: "QuickShip Logistics", location: "Chennai, TN", stipend: "₹17,000/mo", category: "Operations & Supply Chain" },
    { id: 11, title: "AI/ML Research Intern", company: "FutureAI Labs", location: "Bangalore, KA", stipend: "₹28,000/mo", category: "Data Science & Analytics" },
    { id: 12, title: "Cloud DevOps Intern", company: "InfraScale", location: "Remote", stipend: "₹24,000/mo", category: "Information Technology & Software Development" },
];
// --- END DATA ---

// --- Reusable ShadCN-style Pagination Component ---
const InternshipPagination = ({ currentPage, totalPages, onPageChange }) => {
    const handlePrevious = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };
    
    // Generate page numbers with ellipsis for larger sets
    const pageNumbers = [];
    // For simplicity in this example, we'll show all page numbers.
    // A more complex implementation would add '...' for many pages.
    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }

    if (totalPages <= 1) return null;

    return (
        <nav className="flex items-center justify-center space-x-2 mt-10">
            <button onClick={handlePrevious} disabled={currentPage === 1} className="p-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100 transition-colors">
                <ChevronLeft className="h-5 w-5" />
            </button>
            {pageNumbers.map(number => (
                <button
                    key={number}
                    onClick={() => onPageChange(number)}
                    className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                        currentPage === number 
                        ? 'bg-orange-500 text-white shadow-md' 
                        : 'hover:bg-slate-100'
                    }`}
                >
                    {number}
                </button>
            ))}
            <button onClick={handleNext} disabled={currentPage === totalPages} className="p-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100 transition-colors">
                <ChevronRight className="h-5 w-5" />
            </button>
        </nav>
    );
};


const InternshipCard = ({ internship }) => (
    <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-lg border border-slate-200 overflow-hidden group"
    >
        <div className="p-5">
            <h3 className="text-lg font-bold text-blue-900 group-hover:text-orange-600 transition-colors">{internship.title}</h3>
            <p className="text-sm text-slate-600 flex items-center gap-2 mt-1"><Briefcase size={14} /> {internship.company}</p>
            <div className="flex items-center gap-2 text-sm text-slate-500 mt-3">
                <MapPin size={14} />
                <span>{internship.location}</span>
            </div>
            <p className="text-md font-semibold text-green-700 mt-3">{internship.stipend}</p>
        </div>
        <div className="bg-slate-50 px-5 py-3 border-t border-slate-200">
            <Link href={"/ui/apply"}>
            <button className="w-full text-center font-semibold text-blue-800 hover:text-orange-600 rounded-md py-2 transition-colors duration-300 flex items-center justify-center gap-2">
                View Details <ArrowRight size={16} />
            </button>
            </Link>
        </div>
    </motion.div>
);


export default function InternshipsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [filteredInternships, setFilteredInternships] = useState(mockAllInternships);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    
    // --- Pagination State ---
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6; // You can adjust this number

    useEffect(() => {
        let results = mockAllInternships;

        if (selectedCategory !== 'All') {
            results = results.filter(internship => internship.category === selectedCategory);
        }

        if (searchTerm) {
            results = results.filter(internship =>
                internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                internship.company.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredInternships(results);
        setCurrentPage(1); // Reset to first page whenever filters change
    }, [searchTerm, selectedCategory]);
    
    // --- Pagination Logic ---
    const pageCount = Math.ceil(filteredInternships.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredInternships.slice(indexOfFirstItem, indexOfLastItem);

    const FilterSidebar = () => (
        <aside className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-slate-200 h-fit">
            <h3 className="text-xl font-bold text-blue-900">Categories</h3>
            <ul className="mt-4 space-y-2">
                <li key="all">
                    <button
                        onClick={() => setSelectedCategory('All')}
                        className={`w-full text-left p-2 rounded-md text-sm transition-colors ${selectedCategory === 'All' ? 'bg-orange-100 text-orange-700 font-semibold' : 'text-slate-600 hover:bg-slate-100'}`}
                    >
                        All Internships
                    </button>
                </li>
                {categories.map(category => (
                    <li key={category}>
                        <button
                            onClick={() => setSelectedCategory(category)}
                            className={`w-full text-left p-2 rounded-md text-sm transition-colors ${selectedCategory === category ? 'bg-orange-100 text-orange-700 font-semibold' : 'text-slate-600 hover:bg-slate-100'}`}
                        >
                            {category}
                        </button>
                    </li>
                ))}
            </ul>
        </aside>
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50/50 via-white to-orange-50/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-blue-900 tracking-tight">
                        Browse <span className="text-orange-600">Internships</span>
                    </h1>
                    <p className="mt-2 max-w-2xl mx-auto text-lg text-slate-500">Find your next opportunity from thousands of government and private sector listings.</p>
                    <div className="mt-8 max-w-xl mx-auto relative">
                        <input
                            type="text"
                            placeholder="Search by role, company, or skill..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                        />
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        {searchTerm && (
                            <button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                                <X className="h-5 w-5" />
                            </button>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8">
                    {/* ## Desktop Filter Sidebar (No longer sticky) */}
                    <div className="hidden lg:block">
                       <FilterSidebar />
                    </div>

                    {/* ## Mobile Filter Button */}
                    <div className="lg:hidden mb-6">
                        <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="w-full flex items-center justify-center gap-2 p-3 bg-white rounded-lg shadow-sm border border-slate-200 font-semibold text-blue-900">
                           <SlidersHorizontal size={18} />
                           {selectedCategory === 'All' ? 'Filter by Category' : selectedCategory}
                        </button>
                        <AnimatePresence>
                        {isFilterOpen && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden mt-2">
                                <FilterSidebar />
                            </motion.div>
                        )}
                        </AnimatePresence>
                    </div>

                    {/* ## Main Content: Internship Listings */}
                    <main className="lg:col-span-3">
                        <div className="flex justify-between items-center mb-4">
                            <p className="font-semibold text-slate-700">Showing <span className="text-orange-600">{currentItems.length}</span> of <span className="text-blue-900">{filteredInternships.length}</span> results</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <AnimatePresence mode="wait">
                                {currentItems.length > 0 ? (
                                    currentItems.map(internship => (
                                        <InternshipCard key={internship.id} internship={internship} />
                                    ))
                                ) : (
                                    <div className="md:col-span-2 bg-white rounded-lg p-8 text-center border-dashed border-2 border-slate-300">
                                        <h3 className="text-lg font-semibold text-slate-700">No internships match your criteria.</h3>
                                        <p className="text-slate-500 mt-2">Try adjusting your search or filters.</p>
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>
                        
                        <InternshipPagination 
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
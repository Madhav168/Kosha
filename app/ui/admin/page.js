// app/ui/admin/page.js
"use client";

import React, { useState, useEffect } from 'react';
import { useAuth } from '@clerk/nextjs';
import { toast } from 'sonner';
import { Play, Loader2, CheckCircle, Users, Briefcase, BarChart, Search, Clock } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import SmartPagination from '@/components/ui/SmartPagination'; // Import your smart pagination
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"; // Import Shadcn Alert Dialog
import AdminAuth from '@/app/_components/AdminAuth';

// ------------------- StatCard -------------------
const StatCard = ({ icon, label, value, color }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
        <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full bg-${color}-100`}>
                {React.cloneElement(icon, { className: `h-6 w-6 text-${color}-600` })}
            </div>
            <div>
                <p className="text-3xl font-bold text-blue-900">{value}</p>
                <p className="text-sm text-slate-500">{label}</p>
            </div>
        </div>
    </div>
);

// ------------------- AllocationResultTable -------------------
const AllocationResultTable = ({ result }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-xl shadow-lg border border-slate-200"
    >
        <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="text-green-600 h-7 w-7" />
            <h3 className="text-xl font-semibold text-green-800">
                {result.runAt
                    ? `Allocation Run: ${new Date(result.runAt).toLocaleString()}`
                    : `Current Run Successful: ${result.placementsMade} Placements`}
            </h3>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-600">
                    <tr>
                        <th className="p-3 font-semibold">Student Name</th>
                        <th className="p-3 font-semibold">Allocated Internship</th>
                        <th className="p-3 font-semibold">Company</th>
                        <th className="p-3 font-semibold text-right">Match Score</th>
                    </tr>
                </thead>
                <tbody>
                    {result.placements.map((p, index) => (
                        <tr key={index} className="border-b border-slate-200 last:border-b-0">
                            <td className="p-3 font-medium text-slate-800">{p.studentName}</td>
                            <td className="p-3 text-slate-600">{p.internshipRole}</td>
                            <td className="p-3 text-slate-600">{p.companyName}</td>
                            <td className="p-3 text-green-700 font-bold text-right">{p.matchScore}%</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </motion.div>
);

// ------------------- Admin Dashboard (Logic + UI) -------------------
const AdminDashboard = () => {
    const [loading, setLoading] = useState(false);
    const [currentResult, setCurrentResult] = useState(null);
    const [stats, setStats] = useState(null);
    const [history, setHistory] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 2; // Show 2 history runs per page
    const { getToken } = useAuth();

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const token = await getToken();
                const [statsRes, historyRes] = await Promise.all([
                    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/stats/dashboard`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    }),
                    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/allocation/history`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    })
                ]);
                if (statsRes.ok) setStats(await statsRes.json());
                if (historyRes.ok) setHistory(await historyRes.json());
            } catch (error) {
                console.error("Failed to fetch initial data:", error);
            }
        };
        fetchInitialData();
    }, [getToken]);

    const handleRunAllocation = async () => {
        setLoading(true);
        setCurrentResult(null);
        try {
            const token = await getToken();
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/allocation/run`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Allocation failed');
            setCurrentResult(data);
            toast.success("Allocation Complete!", {
                description: `${data.placementsMade} students allocated.`
            });

            // Refresh stats and history
            const [statsRes, historyRes] = await Promise.all([
                fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/stats/dashboard`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                }),
                fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/allocation/history`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                })
            ]);
            if (statsRes.ok) setStats(await statsRes.json());
            if (historyRes.ok) setHistory(await historyRes.json());

        } catch (error) {
            console.error("Allocation failed:", error);
            toast.error("Allocation Failed", { description: error.message });
        } finally {
            setLoading(false);
        }
    };

    const filteredHistory = history
        .map(run => {
            const filteredPlacements = run.placements.filter(p =>
                p.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.internshipRole.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.companyName.toLowerCase().includes(searchTerm.toLowerCase())
            );
            return { ...run, placements: filteredPlacements };
        })
        .filter(run => run.placements.length > 0);

    const pageCount = Math.ceil(filteredHistory.length / itemsPerPage);
    const currentHistoryItems = filteredHistory.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* -------- System Status -------- */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h2 className="text-2xl font-bold text-blue-900 mb-4">System Status</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard
                            icon={<Users />}
                            label="Unallocated Students"
                            value={stats?.unallocatedUsers ?? <Loader2 className="animate-spin h-6 w-6" />}
                            color="orange"
                        />
                        <StatCard
                            icon={<Briefcase />}
                            label="Total Internship Listings"
                            value={stats?.totalInternships ?? <Loader2 className="animate-spin h-6 w-6" />}
                            color="blue"
                        />
                        <StatCard
                            icon={<BarChart />}
                            label="Total Available Capacity"
                            value={stats?.totalCapacity ?? <Loader2 className="animate-spin h-6 w-6" />}
                            color="green"
                        />
                    </div>
                </motion.div>

                {/* -------- Run Allocation Engine -------- */}
                <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 text-center">
                    <h1 className="text-3xl font-extrabold text-blue-900">Smart Allocation Engine</h1>
                    <p className="text-slate-500 mt-2 max-w-2xl mx-auto">
                        Run the AI-powered engine to match all unallocated students with the best available internship
                        opportunities based on the scheme&apos;s fairness and skill criteria.
                    </p>
                    <div className="mt-8 flex justify-center">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <button
                                    disabled={loading || (stats && stats.unallocatedUsers === 0)}
                                    className="w-full max-w-md h-16 px-8 bg-orange-500 text-white font-bold rounded-lg shadow-md hover:bg-orange-600 transition-all duration-300 flex items-center justify-center gap-3 text-lg disabled:bg-slate-400 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="animate-spin" />
                                            <span>Allocating...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Play />
                                            <span>Run Allocation Engine</span>
                                        </>
                                    )}
                                </button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action will run the allocation engine and permanently place students in
                                        internships. This process cannot be undone.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                        onClick={handleRunAllocation}
                                        className="bg-orange-500 hover:bg-orange-600"
                                    >
                                        Yes, run allocation
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </div>

                {/* -------- Current Result -------- */}
                <AnimatePresence>
                    {currentResult && <AllocationResultTable result={currentResult} />}
                </AnimatePresence>

                {/* -------- History -------- */}
                <div className="space-y-8">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                        <h2 className="text-2xl font-bold text-blue-900">Allocation History</h2>
                        <div className="relative w-full md:max-w-xs">
                            <input
                                type="text"
                                placeholder="Search history..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            />
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        </div>
                    </div>

                    <div className="space-y-6">
                        {currentHistoryItems.length > 0 ? (
                            currentHistoryItems.map(run => (
                                <AllocationResultTable key={run._id} result={run} />
                            ))
                        ) : (
                            <div className="bg-white p-8 rounded-xl shadow-md border border-slate-200 text-center">
                                <Clock className="mx-auto h-12 w-12 text-slate-400" />
                                <h3 className="mt-4 text-lg font-semibold text-slate-700">
                                    No Allocation History Found
                                </h3>
                                <p className="text-slate-500 mt-1">
                                    {searchTerm
                                        ? "Your search returned no results."
                                        : "Run the allocation engine to see the results here."}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    <SmartPagination
                        currentPage={currentPage}
                        totalPages={pageCount}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>
        </div>
    );
};

// ------------------- Export with AdminAuth -------------------
export default function AdminPage() {
    return (
        <AdminAuth>
            <AdminDashboard />
        </AdminAuth>
    );
}

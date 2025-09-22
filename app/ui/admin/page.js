"use client";

import React, { useState, useEffect } from 'react';
import { useAuth } from '@clerk/nextjs';
import { toast } from 'sonner';
import { Play, Loader2, CheckCircle, Users, Briefcase, BarChart } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";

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


export default function AdminAllocationPage() {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [stats, setStats] = useState(null);
    const { getToken } = useAuth();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = await getToken();
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/stats/dashboard`, {
                    headers: { 'Authorization': `Bearer ${token}` },
                });
                if (!response.ok) throw new Error('Failed to fetch stats');
                const data = await response.json();
                setStats(data);
            } catch (error) {
                console.error("Failed to fetch initial stats:", error);
            }
        };
        fetchStats();
    }, [getToken]);

    const handleRunAllocation = async () => {
        if (!confirm("Are you sure you want to run the allocation engine? This will place students and cannot be undone.")) return;
        setLoading(true);
        setResult(null);
        try {
            const token = await getToken();
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/allocation/run`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Allocation failed');
            setResult(data);
            toast.success("Allocation Complete!", {
                description: `${data.placementsMade} students have been successfully allocated.`,
            });
            // Refresh stats after allocation
            const statsResponse = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/stats/dashboard`, { headers: { 'Authorization': `Bearer ${token}` } });
            const newStats = await statsResponse.json();
            setStats(newStats);

        } catch (error) {
            console.error("Allocation failed:", error);
            toast.error("Allocation Failed", { description: error.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* --- At-a-Glance Stats --- */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h2 className="text-2xl font-bold text-blue-900 mb-4">System Status</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard icon={<Users />} label="Unallocated Students" value={stats?.unallocatedUsers ?? <Loader2 className="animate-spin h-6 w-6" />} color="orange" />
                        <StatCard icon={<Briefcase />} label="Total Internship Listings" value={stats?.totalInternships ?? <Loader2 className="animate-spin h-6 w-6" />} color="blue" />
                        <StatCard icon={<BarChart />} label="Total Available Capacity" value={stats?.totalCapacity ?? <Loader2 className="animate-spin h-6 w-6" />} color="green" />
                    </div>
                </motion.div>

                {/* --- Allocation Engine Control --- */}
                <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 text-center">
                    <h1 className="text-3xl font-extrabold text-blue-900">Smart Allocation Engine</h1>
                    <p className="text-slate-500 mt-2 max-w-2xl mx-auto">
                        Run the AI-powered engine to match all unallocated students with the best available internship opportunities based on the scheme&apos;s fairness and skill criteria.
                    </p>
                    <div className="mt-8 flex justify-center">
                        <button
                            onClick={handleRunAllocation}
                            disabled={loading || (stats && stats.unallocatedUsers === 0)}
                            className="w-full max-w-md h-16 px-8 bg-orange-500 text-white font-bold rounded-lg shadow-md hover:bg-orange-600 transition-all duration-300 flex items-center justify-center gap-3 text-lg disabled:bg-slate-400 disabled:cursor-not-allowed"
                        >
                            {loading ? <><Loader2 className="animate-spin" /><span>Allocating...</span></> : <><Play /><span>Run Allocation Engine</span></>}
                        </button>
                    </div>
                </div>

                {/* --- Allocation Results Table --- */}
                <AnimatePresence>
                    {result && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-6 rounded-xl shadow-lg border border-slate-200"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <CheckCircle className="text-green-600 h-7 w-7" />
                                <h3 className="text-xl font-semibold text-green-800">Allocation Successful: {result.placementsMade} Placements</h3>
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
                                            <tr key={index} className="border-b border-slate-200">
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
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
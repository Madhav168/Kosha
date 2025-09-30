// app/_components/AdminAuth.js

"use client";

import React, { useState, useEffect } from 'react';
import { ShieldCheck, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminAuth({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    const ADMIN_SECRET_CODE = "123456"; // Your secret code

    useEffect(() => {
        // Check if the user is already authenticated in this session
        const sessionAuth = sessionStorage.getItem('admin-authenticated');
        if (sessionAuth === 'true') {
            setIsAuthenticated(true);
        }
        setIsLoading(false);
    }, []);

    const handlePasswordSubmit = () => {
        if (password === ADMIN_SECRET_CODE) {
            sessionStorage.setItem('admin-authenticated', 'true');
            setIsAuthenticated(true);
            toast.success("Access Granted!");
        } else {
            toast.error("Access Denied", { description: "The code you entered is incorrect." });
            setPassword('');
        }
    };

    if (isLoading) {
        return null; // Render nothing while checking session storage
    }

    if (!isAuthenticated) {
        // If not authenticated, show the password prompt screen
        return (
            <div className="py-25 bg-slate-100 flex items-center justify-center p-4">
                <div className="w-full max-w-md text-center">
                    <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200">
                        <ShieldAlert className="mx-auto h-16 w-16 text-orange-500" />
                        <h1 className="text-2xl font-bold text-blue-900 mt-4">Admin Access Required</h1>
                        <p className="text-slate-500 mt-2">
                            This area is protected. Please enter the access code to continue.
                        </p>
                        <div className="mt-6 space-y-4">
                            <input
                                type="password"
                                placeholder="Enter access code..."
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handlePasswordSubmit()}
                                className="w-full text-center p-3 text-lg border-2 border-slate-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                            />
                            <button
                                onClick={handlePasswordSubmit}
                                className="w-full h-12 px-6 bg-orange-500 text-white font-bold rounded-lg shadow-md hover:bg-orange-600 transition-all duration-300 flex items-center justify-center gap-2 text-lg"
                            >
                                <ShieldCheck />
                                Grant Access
                            </button>
                            <p className="text-xs text-red-500">
                                (Beta mode: The access code is <code className="font-mono bg-slate-200 px-1 py-0.5 rounded">123456</code>)
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // If authenticated, render the actual admin page content
    return <>{children}</>;
}
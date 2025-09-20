"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import locationsList from '@/lib/locations';

export default function LocationAutocomplete({ id, label, value, onChange, error }) {
    const [suggestions, setSuggestions] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef(null);

    useEffect(() => {
        if (value && value.length > 1) {
            const filtered = locationsList.filter(location =>
                location.toLowerCase().includes(value.toLowerCase())
            );
            setSuggestions(filtered.slice(0, 7));
            setIsOpen(true);
        } else {
            setSuggestions([]);
            setIsOpen(false);
        }
    }, [value]);

    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [wrapperRef]);
    
    const isFloating = value && value !== '';
    const isError = error && !value;

    const handleSelect = (selectedValue) => {
        onChange(selectedValue);
        setIsOpen(false);
    };
    
    const handleInputChange = (e) => {
        onChange(e.target.value);
    };

    return (
        <div className="relative" ref={wrapperRef}>
            <label
                htmlFor={id}
                className={`absolute left-0 transition-all duration-300 pointer-events-none ${isError ? 'text-red-500' : 'text-slate-500'} 
                             ${isFloating ? 'top-0 text-xs text-blue-800' : 'top-1/2 -translate-y-1/2'}`}
            >
                {label} <span className="text-red-500">*</span>
            </label>
            <input
                type="text"
                id={id}
                name={id}
                value={value || ''}
                onChange={handleInputChange}
                onFocus={() => value && value.length > 1 && setIsOpen(true)}
                autoComplete="off"
                className={`w-full px-3 py-2 bg-transparent border-b-2 outline-none transition-colors ${isError ? 'border-red-500' : 'border-slate-200 focus:border-orange-500'}`}
            />

            <AnimatePresence>
                {isOpen && suggestions.length > 0 && (
                    <motion.ul
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-md shadow-lg max-h-60 overflow-y-auto"
                    >
                        {suggestions.map((suggestion, index) => (
                            <li key={index}>
                                <button
                                    type="button"
                                    onClick={() => handleSelect(suggestion)}
                                    className="w-full text-left px-4 py-2 text-slate-700 hover:bg-orange-100 transition-colors"
                                >
                                    {suggestion}
                                </button>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    );
}
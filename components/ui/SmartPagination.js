"use client";

import React from 'react';
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
    PaginationEllipsis,
} from "@/components/ui/pagination"; // Make sure this path is correct
import { cn } from "@/lib/utils"; // Import the cn utility

export default function SmartPagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    const handlePrevious = () => { if (currentPage > 1) onPageChange(currentPage - 1); };
    const handleNext = () => { if (currentPage < totalPages) onPageChange(currentPage + 1); };

    const getPageNumbers = () => {
        const pageNumbers = [];
        const maxPagesToShow = 5;
        
        if (totalPages <= maxPagesToShow + 2) {
            for (let i = 1; i <= totalPages; i++) pageNumbers.push(i);
        } else {
            pageNumbers.push(1);
            let startPage = Math.max(2, currentPage - 1);
            let endPage = Math.min(totalPages - 1, currentPage + 1);

            if (currentPage <= 3) {
                startPage = 2;
                endPage = 4;
            } else if (currentPage >= totalPages - 2) {
                startPage = totalPages - 3;
                endPage = totalPages - 1;
            }

            if (startPage > 2) pageNumbers.push('...');
            for (let i = startPage; i <= endPage; i++) pageNumbers.push(i);
            if (endPage < totalPages - 1) pageNumbers.push('...');
            pageNumbers.push(totalPages);
        }
        return pageNumbers;
    };

    const pageNumbers = getPageNumbers();

    return (
        <Pagination className="mt-10">
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious 
                        onClick={handlePrevious} 
                        disabled={currentPage === 1}
                        className={! (currentPage === 1) ? "cursor-pointer" : ""}
                    />
                </PaginationItem>

                {pageNumbers.map((number, index) => (
                    <PaginationItem key={`${number}-${index}`}>
                        {number === '...' ? (
                            <PaginationEllipsis />
                        ) : (
                            <PaginationLink 
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onPageChange(number);
                                }}
                                // FIX: We no longer use isActive. We control all styles here.
                                className={cn(
                                    "cursor-pointer",
                                    currentPage === number && 'bg-orange-500 text-white hover:bg-orange-600 hover:text-white'
                                )}
                            >
                                {number}
                            </PaginationLink>
                        )}
                    </PaginationItem>
                ))}

                <PaginationItem>
                    <PaginationNext 
                        onClick={handleNext} 
                        disabled={currentPage === totalPages}
                        className={! (currentPage === totalPages) ? "cursor-pointer" : ""}
                    />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    );
}


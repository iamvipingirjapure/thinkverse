import { useState, useMemo, useEffect } from 'react';

export interface UsePaginationResult<T> {
    currentPage: number;
    totalPages: number;
    currentItems: T[];
    goToPage: (page: number) => void;
    nextPage: () => void;
    prevPage: () => void;
}

export function usePagination<T>(
    items: T[],
    itemsPerPage: number = 5
): UsePaginationResult<T> {
    const [currentPage, setCurrentPage] = useState<number>(1);

    const totalPages = Math.ceil(items.length / itemsPerPage);

    const currentItems = useMemo<T[]>(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return items.slice(startIndex, endIndex);
    }, [items, currentPage, itemsPerPage]);

    const goToPage = (page: number): void => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const nextPage = (): void => {
        if (currentPage < totalPages) {
            setCurrentPage((prev) => prev + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const prevPage = (): void => {
        if (currentPage > 1) {
            setCurrentPage((prev) => prev - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    useEffect(() => {
        setCurrentPage(1);
    }, [items]);

    return {
        currentPage,
        totalPages,
        currentItems,
        goToPage,
        nextPage,
        prevPage,
    };
}

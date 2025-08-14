import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

/**
 * A custom hook to filter a data array based on a search term from the Redux store, with debounce.
 * @param data The original array of data to filter.
 * @returns The filtered array of data.
 */
export const useFilteredData = (data: any[] = []) => {
    // Get the search text from the Redux store
    const searchText = useSelector((state: any) => state.searchText);
    const [filteredData, setFilteredData] = useState(data);

    useEffect(() => {
        const handler = setTimeout(() => {
            // If there is no search text, show the original data
            if (!searchText?.trim()?.length) {
                setFilteredData(data);
            } else {
                // Filter the data. This logic is now centralized here.
                const newFilteredData = data?.filter(item =>
                    Object.values(item).some(value =>
                        String(value)?.trim().toLowerCase().includes(searchText?.trim().toLowerCase())
                    )
                );

                setFilteredData(newFilteredData);
            }
        }, 300); // 300ms debounce

        return () => clearTimeout(handler);
    }, [searchText, data]); // Re-run the effect when search text or original data changes

    return filteredData || [];
};

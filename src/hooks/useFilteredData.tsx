import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

/**
 * A custom hook to filter a data array based on a search term from the Redux store, with debounce.
 * @param data The original array of data to filter.
 * @returns The filtered array of data.
 */
export const useFilteredData = (data?: any) => {
    const { currentModule } = useSelector((state: any) => state.reduxData)
    const moduleData = useSelector((state: any) => state.reduxData?.[`${currentModule}_data`]) || [];
    const searchText = useSelector((state: any) => state.searchText);
    const [filteredData, setFilteredData] = useState(moduleData); // Initialize with module data

    useEffect(() => {
        setFilteredData(moduleData);
    }, [moduleData]) // This effect is just to ensure the moduleData is logged when it changes

    useEffect(() => {
        const handler = setTimeout(() => {
            if (!searchText?.trim()?.length) {
                setFilteredData(moduleData);
            } else {
                const newFilteredData = moduleData?.filter((item: any) =>
                    Object.values(item).some(value =>
                        String(value)?.trim().toLowerCase().includes(searchText?.trim().toLowerCase())
                    )
                );

                setFilteredData(newFilteredData);
            }
        }, 300); // 300ms debounce

        return () => clearTimeout(handler);
    }, [searchText, moduleData]); // Re-run the effect when search text or original data changes

    return filteredData || [];
};

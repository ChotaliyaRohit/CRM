// src/hooks/useFetchData.ts
import { useState, useEffect, useCallback } from 'react';
import axios, { AxiosError } from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { reduxSliceData } from '@/redux/features/reduxData';
import { RootState } from '@/redux/store/store';
import API_URL from '../apiUri';
const API_BASE_URL = API_URL.base

interface FetchDataOptions {
    params?: Record<string, any>; // For additional query parameters
    isPaginated?: boolean; // New option to control pagination
}

export const useFetchData = <T>(module: string, options?: FetchDataOptions) => {
    const [data, setData] = useState<T[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [totalItems, setTotalItems] = useState<number>(0);
    const dispatch = useDispatch();
    const { loadingApiStatus } = useSelector((state: any) => state.reduxData);
    const moduleData = useSelector((state: any) => state.reduxData?.[`${module}_data`]) || [];
    console.log(moduleData, 'moduleData +++++');
    console.log(data, 'data +++++');

    // Get common pagination state from Redux
    const commonPagination = useSelector((state: RootState) => state.pagination);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);

        // Build params conditionally based on the new 'isPaginated' option
        let requestParams: Record<string, any> = { ...options?.params };

        // If the API is paginated, include the pagination parameters
        if (options?.isPaginated !== false) {
            const pageIndex = commonPagination?.pageIndex ?? 1;
            const pageSize = commonPagination?.pageSize ?? 10;
            requestParams = { ...requestParams, pageIndex, pageSize };
        }

        try {
            dispatch(reduxSliceData({ key: 'loadingApiStatus', data: true }))
            const response: any = await axios.get<{ data: T[], meta: { totalItems: number } }>(
                `${API_BASE_URL}${module}`,
                {
                    params: requestParams, // Use the dynamically built params object
                }
            );

            if (response?.data) {
                setData(response?.data?.apiData);

                dispatch(reduxSliceData({ key: `${module}_data`, data: response?.data?.apiData }))
                setTotalItems(response?.data?.apiData?.totalRecords || response?.data?.apiData?.length || 0);
            }
        } catch (err: unknown) {
            const axiosError = err as AxiosError;
            console.error(`Failed to fetch data for module "${module}":`, axiosError);
            setError(axiosError.message || 'An unexpected error occurred.');
            dispatch(reduxSliceData({ key: 'allData', data: [] }))
            setData([]);

        } finally {
            dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))
            setLoading(false);
        }
    }, [module, commonPagination, options?.params]); // Re-fetch only when these dependencies change

    useEffect(() => {
        if (module) {
            fetchData();
        }
    }, [fetchData, module]);

    return { data: moduleData, loading, error, totalItems, fetchData };
};
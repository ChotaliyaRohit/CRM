// src/component/pages/crm/salesPerson/DynamicSalesPerson.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Spin } from 'antd/es';
import { DUMMY_RAW_MATERIAL_SPECIFICATION_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
import CrmCommonHeader from '../../CrmCommonHeader';

interface DynamicPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., '1' or 'new')
    };
}

const DynamicPage: React.FC<DynamicPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const { eventType } = useSelector((state: any) => state.reduxData);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.RAW_MATERIAL_SPECIFICATION }));

        const fetchInitialPageData = async () => {
            setLoading(true);
            const data = DUMMY_RAW_MATERIAL_SPECIFICATION_ITEMS.find(item => item.key === id); // Assuming 'key' is the ID
            // if (!data && id !== 'new') {
            //     message.error('Raw Material Specification not found!');
            //     router.push('/crm/raw_material_specification');
            // }
            setLoading(false);
        };

        fetchInitialPageData();
    }, [id, dispatch, router]);

    return (
        <>
            <CrmCommonHeader
                isDynamicRoute={true}
                breadCum={capitalizeFirstLetter(eventType)}
            />
            {loading && id !== 'new' ? (
                <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                <TabWiseCrmModules fromModule={MODULES.RAW_MATERIAL_SPECIFICATION} defaultKey="raw-material-specification-details" />
            )}
        </>
    );
};

export default DynamicPage;
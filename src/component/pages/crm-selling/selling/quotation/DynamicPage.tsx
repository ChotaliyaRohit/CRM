// src/component/pages/crm/quotation/DynamicQuotation.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Spin, message, Button } from 'antd/es';
import { DUMMY_QUOTATION_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { Layout } from 'antd/es';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import { TabWiseCrmModules } from '../../TabWiseCrmModules'; // Import TabWiseCrmModules
import CrmCommonHeader from '../../CrmCommonHeader';

interface DynamicCustomerPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'QUO001' or 'new')
    };
}

const DynamicPage: React.FC<DynamicCustomerPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const { eventType } = useSelector((state: any) => state.reduxData);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.QUOTATION }));

        const fetchInitialPageData = async () => {
            setLoading(true);
            const data = DUMMY_QUOTATION_ITEMS.find(item => item.id === id);
            // if (!data && id !== 'new') {
            //     message.error('Quotation not found!');
            //     router.push('/crm/quotation');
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
                <TabWiseCrmModules fromModule={MODULES.QUOTATION} defaultKey="quotation-details" />
            )}
        </>
    );
};

export default DynamicPage;
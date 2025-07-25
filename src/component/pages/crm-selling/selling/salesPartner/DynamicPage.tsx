// src/component/pages/crm/salesPartner/DynamicSalesPartner.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Spin, message } from 'antd/es';
import { DUMMY_SALES_PARTNER_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { Layout } from 'antd/es';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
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
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.SALES_PARTNER }));

        const fetchInitialPageData = async () => {
            setLoading(true);
            const data = DUMMY_SALES_PARTNER_ITEMS.find(item => item.id === id);
            // if (!data && id !== 'new') {
            //     message.error('Sales Partner not found!');
            //     router.push('/crm/sales_partner');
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
                <TabWiseCrmModules fromModule={MODULES.SALES_PARTNER} defaultKey="sales-partner-details" />
            )}
        </>
    );
};

export default DynamicPage;
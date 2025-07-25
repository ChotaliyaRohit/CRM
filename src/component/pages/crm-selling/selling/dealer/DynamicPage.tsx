'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Spin } from 'antd/es'; // Keep Form, Spin, message, Button for overall page management
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { DUMMY_DEALER_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction'; // Import if not already
import { TabWiseCrmModules } from '../../TabWiseCrmModules'; // Import TabWiseCrmModules

interface DynamicDealerPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'DLR001' or 'new')
    };
}

const Page: React.FC<DynamicDealerPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const { eventType } = useSelector((state: any) => state.reduxData);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.DEALER }));

        const fetchInitialPageData = async () => {
            setLoading(true);
            const data = DUMMY_DEALER_ITEMS.find(item => item.id === id);
            if (!data && id !== 'new') {
                // message.error('Dealer not found!');
                // router.push('/crm/dealer');
            }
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
                <TabWiseCrmModules fromModule={MODULES.DEALER} defaultKey="dealer-details" />
            )}
        </>
    );
};

export default Page;
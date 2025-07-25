// src/component/pages/crm/rollerType/DynamicRollerType.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Spin } from 'antd/es';
import { DUMMY_ROLLER_TYPE_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
import CrmCommonHeader from '../../CrmCommonHeader';

interface DynamicCustomerPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'RT001' or 'new')
    };
}

const DynamicPage: React.FC<DynamicCustomerPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const { eventType } = useSelector((state: any) => state.reduxData);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.ROLLER_TYPE }));

        const fetchInitialPageData = async () => {
            setLoading(true);
            const data = DUMMY_ROLLER_TYPE_ITEMS.find(item => item.code === id); // Assuming 'code' is the ID
            // if (!data && id !== 'new') {
            //     message.error('Roller Type not found!');
            //     router.push('/crm/roller_type');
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
                <TabWiseCrmModules fromModule={MODULES.ROLLER_TYPE} defaultKey="roller-type-details" />
            )}
        </>
    );
};

export default DynamicPage;
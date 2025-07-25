// src/component/pages/crm/inputMaterialAttributes/DynamicInputMaterialAttributes.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Spin } from 'antd/es';
import { DUMMY_INPUT_MATERIAL_ATTRIBUTES_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
import CrmCommonHeader from '../../CrmCommonHeader';

interface DynamicPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'QUO001' or 'new')
    };
}

const DynamicPage: React.FC<DynamicPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const { eventType } = useSelector((state: any) => state.reduxData);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.INPUT_MATERIAL_ATTRIBUTES }));

        const fetchInitialPageData = async () => {
            setLoading(true);
            const data = DUMMY_INPUT_MATERIAL_ATTRIBUTES_ITEMS.find(item => item.key === id); // Assuming 'key' is the ID
            // if (!data && id !== 'new') {
            //     message.error('Input Material Attributes not found!');
            //     router.push('/crm/input_material_attributes');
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
                <TabWiseCrmModules fromModule={MODULES.INPUT_MATERIAL_ATTRIBUTES} defaultKey="input-material-attributes-details" />
            )}
        </>
    );
};

export default DynamicPage;
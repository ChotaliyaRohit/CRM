// src/component/pages/crm/departmentMaster/DynamicDepartmentMaster.tsx
'use client';

import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Spin, message, Button } from 'antd/es';
import { DUMMY_DEPARTMENT_MASTER_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { Layout } from 'antd/es';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
import { useState, useEffect } from 'react';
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
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.DEPARTMENT }));

        const fetchInitialPageData = async () => {
            setLoading(true);
            const data = DUMMY_DEPARTMENT_MASTER_ITEMS.find(item => item.key === id); // Assuming 'key' is the ID
            if (!data && id !== 'new') {
                message.error('Department not found!');
                router.push('/crm/department_master');
            }
            setLoading(false);
        };

        fetchInitialPageData();
    }, [id, dispatch, router]);

    return (
        <>
            <CrmCommonHeader
                isDynamicRoute={true}
                breadCum={capitalizeFirstLetter(eventType || (id === 'new' ? 'New' : 'View'))}
            />
            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                {loading && id !== 'new' ? (
                    <Spin size="large" className="flex justify-center items-center h-full" />
                ) : (
                    <TabWiseCrmModules fromModule={MODULES.DEPARTMENT} defaultKey="department-master-details" />
                )}
            </Layout>
        </>
    );
};

export default DynamicPage;
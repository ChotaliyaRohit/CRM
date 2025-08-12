// src/component/pages/crm/salesOrder/DynamicSalesOrder.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, message, Spin } from 'antd/es';
import { DUMMY_CHILD_SALES_ORDER_ITEMS, DUMMY_SALES_ORDER_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
import CrmCommonHeader from '../../CrmCommonHeader';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import SalesOrdersForm from '@/component/forms/crm-selling/SalesOrdersForm';
import ChildSalesOrdersForm from '@/component/forms/crm-selling/ChildSalesOrdersForm';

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
    const [form] = Form.useForm();
    const { eventType } = useSelector((state: any) => state.reduxData);
    const { currentPageMode = null } = useSelector((state: any) => state.reduxData);
    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.CHILD_SALES_ORDER }));

        const fetchInitialPageData = async () => {
            setLoading(true);
            const data = DUMMY_CHILD_SALES_ORDER_ITEMS.find(item => item.id === id);
            setLoading(false);
        };

        fetchInitialPageData();
    }, [id, dispatch, router]);

        const onFinish = async (values: any) => {
        try {
            await form.validateFields();
            console.log('Contract Form Data:', values);
            message.success('Contract saved successfully!');
            // Implement your API call here to save the contract data
        } catch (errorInfo) {
            console.error('Validation Failed:', errorInfo);
            message.error('Please fill in all required fields.');
        }
    };

    return (
        <>
            <CrmCommonHeader
                isDynamicRoute={true}
                breadCum={capitalizeFirstLetter(eventType)}
            />
            {loading && id !== 'new' ? (
                <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                <CommonFormForTab
                    shouldButtonShow={currentPageMode !== COMMON_TEXTS.VIEW}
                    initialValues={DUMMY_CHILD_SALES_ORDER_ITEMS}
                    onFinish={onFinish}
                    form={form}
                    body={<ChildSalesOrdersForm form={form} disabled={currentPageMode === COMMON_TEXTS.VIEW} />}
                />
            )}
        </>
    );
};

export default DynamicPage;
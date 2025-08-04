// src/component/pages/masters/DynamicCustomerType.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Spin, message } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { DUMMY_CUSTOMER_TYPES } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import CustomerTypeForm from '@/component/forms/crm-selling/CustomerTypeForm';

interface DynamicPageProps {
    params: {
        id: string | null;
    };
}

const DynamicCustomerType: React.FC<DynamicPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [customerTypeData, setCustomerTypeData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.CUSTOMER_TYPE }));
        const fetchCustomerType = async () => {
            setLoading(true);
            const data = DUMMY_CUSTOMER_TYPES.find(type => type.key === id);

            if (data) {
                setCustomerTypeData(data);
                form.setFieldsValue(data);
            } else if (id === 'new') {
                setCustomerTypeData({});
                form.resetFields();
            } else {
                // message.error('Customer Type not found!');
                // router.push('/masters/customer-type');
            }
            setLoading(false);
        };

        fetchCustomerType();
    }, [id, dispatch, form, router]);

    const onFinish = async (values: any) => {
        try {
            await form.validateFields();
            console.log('Customer Type Form Data:', values);
            message.success('Customer Type saved successfully!');
        } catch (errorInfo) {
            console.error('Validation Failed:', errorInfo);
            message.error('Please fill in all required fields.');
        }
    };

    const onFormFailed = (errorInfo: any) => {
        console.error('Form submission failed:', errorInfo);
        message.error('Form submission failed. Please check inputs.');
    };
    const { currentPageMode = null } = useSelector((state: any) => state.reduxData);

    return (
        <>
            <CrmCommonHeader isDynamicRoute={true} />
            {loading && id !== 'new' ? (
                <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                <CommonFormForTab
                    shouldButtonShow={currentPageMode !== COMMON_TEXTS.VIEW}
                    initialValues={customerTypeData}
                    onFinish={onFinish}
                    form={form}
                    body={<CustomerTypeForm form={form} disabled={currentPageMode === COMMON_TEXTS.VIEW} />}
                    onFormSubmitFailed={onFormFailed}
                />
            )}
        </>
    );
};

export default DynamicCustomerType;

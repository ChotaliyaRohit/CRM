// src/component/pages/crm/opportunityType/DynamicOpportunityType.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Spin, message } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import OpportunityTypeDetailsForm from '@/component/forms/crm-selling/OpportunityTypeDetailsForm';
import { DUMMY_INDUSTRY_TYPE_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import IndustryForm from '@/component/forms/crm-selling/IndustryDetailsForm';

interface DynamicCustomerPageProps {
    params: {
        id: string | null;
    };
}

const DynamicPage: React.FC<DynamicCustomerPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [opportunityTypeData, setOpportunityTypeData] = useState<any | null>(null);
    const { eventType } = useSelector((state: any) => state.reduxData);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.OPPORTUNITY_TYPE }));
        const fetchOpportunityType = async () => {
            setLoading(true);
            const data = DUMMY_INDUSTRY_TYPE_ITEMS.find(type => type.key === id);

            if (data) {
                setOpportunityTypeData(data);
                form.setFieldsValue(data);
            } else if (id === 'new') {
                setOpportunityTypeData({});
                form.resetFields();
            } else {
                // message.error('Opportunity Type not found!');
                // router.push('/crm/opportunity_type');
            }
            setLoading(false);
        };

        fetchOpportunityType();
    }, [id, dispatch, form, router]);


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

    const onFormFailed = (errorInfo: any) => {
        console.error('Form submission failed:', errorInfo);
        message.error('Form submission failed. Please check inputs.');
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
                    initialValues={opportunityTypeData}
                    onFinish={onFinish}
                    form={form}
                    body={<IndustryForm form={form} />}
                    onFinishFailed={onFormFailed}
                />
            )}
        </>
    );
};

export default DynamicPage;
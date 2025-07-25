// src/component/pages/crm/opportunityType/DynamicOpportunityType.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { Form, Spin, message, Layout } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import OpportunityTypeDetailsForm from '@/component/forms/crm-selling/OpportunityTypeDetailsForm';
import { DUMMY_OPPORTUNITY_TYPE_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';

interface DynamicOpportunityTypePageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'OT001' or 'new')
    };
}

const DynamicOpportunityTypePage: React.FC<DynamicOpportunityTypePageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [opportunityTypeData, setOpportunityTypeData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.OPPORTUNITY_TYPE }));
        const fetchOpportunityType = async () => {
            setLoading(true);
            const data = DUMMY_OPPORTUNITY_TYPE_ITEMS.find(type => type.key === id);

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
                addBtnTitle={id === 'new' ? 'Add Opportunity Type' : 'Edit Opportunity Type'}
            />
            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                {loading && id !== 'new' ? (
                    <Spin size="large" className="flex justify-center items-center h-full" />
                ) : (
                    <div >
                        <CommonFormForTab
                            initialValues={opportunityTypeData}
                            onFinish={onFinish}
                            form={form}
                            body={<OpportunityTypeDetailsForm form={form} />}
                            onFormSubmitFailed={onFormFailed}
                        />
                    </div>

                )}
            </Layout>
        </>
    );
};

export default DynamicOpportunityTypePage;
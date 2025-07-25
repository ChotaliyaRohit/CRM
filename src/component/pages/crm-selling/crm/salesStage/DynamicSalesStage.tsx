// src/app/(main)/crm/sales_stage/[id]/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { Form, Spin, message } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import SalesStageDetailsForm from '@/component/forms/crm-selling/SalesStageDetailsForm'; // Your Sales Stage Details Form
import { DUMMY_SALES_STAGE_ITEMS } from '@/dummyData'; // Your dummy data source
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { Layout } from 'antd/es';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';

interface SalesStageDetailsPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL
    };
}

const DynamicSalesStagePage: React.FC<SalesStageDetailsPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [salesStageData, setSalesStageData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.SALES_STAGE }));
        const fetchSalesStage = async () => {
            setLoading(true);
            const data = DUMMY_SALES_STAGE_ITEMS.find(stage => stage.key === id);

            if (data) {
                setSalesStageData(data);
                form.setFieldsValue(data);
            } else if (id === 'new') {
                setSalesStageData({});
                form.resetFields();
            } else {
                // message.error('Sales Stage not found!');
                // router.push('/crm/sales_stage');
            }
            setLoading(false);
        };

        fetchSalesStage();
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
            <CrmCommonHeader isDynamicRoute={true} />
            <Layout style={{ minHeight: '100vh', marginTop: '20px' }} className='gap-4 bg-transparent layout-main'>
                {loading && id !== 'new' ? (
                    <Spin size="large" className="flex justify-center items-center h-full" />
                ) : (
                    <div >
                        <CommonFormForTab
                            initialValues={salesStageData}
                            onFinish={onFinish}
                            form={form}
                            body={<SalesStageDetailsForm form={form} />}
                            onFormSubmitFailed={onFormFailed}
                        />
                    </div>

                )}
            </Layout>
        </>
    )
}

export default DynamicSalesStagePage;
// src/component/pages/crm/marketSegment/DynamicMarketSegment.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { Form, Spin, message, Layout } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import MarketSegmentDetailsForm from '@/component/forms/crm-selling/MarketSegmentDetailsForm';
import { DUMMY_MARKET_SEGMENT_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';

interface DynamicMarketSegmentPageProps {
    params: {
        id: string; // The dynamic ID from the URL (e.g., 'MS001' or 'new')
    };
}

const DynamicMarketSegmentPage: React.FC<DynamicMarketSegmentPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [marketSegmentData, setMarketSegmentData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.MARKET_SEGMENT }));
        const fetchMarketSegment = async () => {
            setLoading(true);
            const data = DUMMY_MARKET_SEGMENT_ITEMS.find(segment => segment.key === id);

            if (data) {
                setMarketSegmentData(data);
                form.setFieldsValue(data);
            } else if (id === 'new') {
                setMarketSegmentData({});
                form.resetFields();
            } else {
                message.error('Market Segment not found!');
                router.push('/crm/market_segment');
            }
            setLoading(false);
        };

        id ? fetchMarketSegment() : setLoading(false);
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
            <CrmCommonHeader isDynamicRoute={true}
                addBtnTitle={id === 'new' ? 'Add Market Segment' : 'Edit Market Segment'}
            />
            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                {loading && id !== 'new' ? (
                    <Spin size="large" className="flex justify-center items-center h-full" />
                ) : (
                    <div >
                        <CommonFormForTab
                            initialValues={marketSegmentData}
                            onFinish={onFinish}
                            form={form}
                            body={<MarketSegmentDetailsForm form={form} />}
                            onFormSubmitFailed={onFormFailed}
                        />
                    </div>
                )}
            </Layout>
        </>
    );
};

export default DynamicMarketSegmentPage;
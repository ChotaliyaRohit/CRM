// src/component/pages/crm/opportunityType/DynamicOpportunityType.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Spin, message } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import OpportunityTypeDetailsForm from '@/component/forms/crm-selling/OpportunityTypeDetailsForm';
import { DUMMY_LEAD_TYPE_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import ItemPropertyDetailsForm from '@/component/forms/crm-selling/ItemPropertyForm';
import RawMaterialForm from '@/component/forms/crm-selling/RawMaterialForm';
import RfqDetailsForm from '@/component/forms/crm-selling/RfqDetailsForm';

interface DynamicPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'OT001' or 'new')
    };
}

const DynamicPage: React.FC<DynamicPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [opportunityTypeData, setOpportunityTypeData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.RFQ }));
        const fetchOpportunityType = async () => {
            setLoading(true);
            const data = DUMMY_LEAD_TYPE_ITEMS.find(type => type.key === id);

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
    const { currentPageMode = null } = useSelector((state: any) => state.reduxData);

    return (
        <>
            <CrmCommonHeader
                isDynamicRoute={true}
            />
            {loading && id !== 'new' ? (
                <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                <CommonFormForTab
                    shouldButtonShow={currentPageMode !== COMMON_TEXTS.VIEW}

                    initialValues={opportunityTypeData}
                    onFinish={onFinish}
                    form={form}
                    body={<RfqDetailsForm form={form} disabled={currentPageMode === COMMON_TEXTS.VIEW} />}
                    onFormSubmitFailed={onFormFailed}
                />

            )}
        </>
    );
};

export default DynamicPage;
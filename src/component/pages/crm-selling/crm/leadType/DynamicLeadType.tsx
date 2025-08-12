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
import service from '@/component/commons/service/service';
import { useCrudOperations } from '@/utils/api/useCrudOperation';

interface DynamicPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'OT001' or 'new')
    };
}

const DynamicPage: React.FC<DynamicPageProps> = ({ params }) => {
    const { currentPageMode, currentModule } = useSelector((state: any) => state.reduxData);
    const { updateItem, createItem, getById } = useCrudOperations(service.API_URL.leadType.listing);
    const { id = null } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.LEAD_TYPE }));
        // Do uncomment when API is ready
        // id ? fetchData() : setLoading(false);
    }, [id]);
    const fetchData = async () => {
        setLoading(true);
        try {
            if (id) {
                const data = await getById(id);
                setFormData(data);
                form.setFieldsValue(data);
            } else {
                form.resetFields();
                setFormData({});
            }
        } catch (err) {
            message.error('Failed to load data.');
            router.push(`/${module}`);
        } finally {

            setLoading(false);
        }
    };

    const onFinish = async (values: any) => {
        try {
            await form.validateFields();
            if (currentPageMode === COMMON_TEXTS.EDIT && id) {
                let response = await updateItem(id, values);
                console.log(response, 'response');
            } else {
                let response = await createItem(values);
                console.log(response, 'response');
            }
            // Redirect to listing page
            router.push(`/${currentModule}`);
        } catch (error) {
            console.error('Error saving data:', error);
        }
    };

    const onFormFailed = (errorInfo: any) => {
        console.error('Form submission failed::', errorInfo);
    };
    return (
        <>
            <CrmCommonHeader
                isDynamicRoute={true}
            />
            {loading && id !== 'new' ? (
                <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                <CommonFormForTab
                    initialValues={formData}
                    onFinish={onFinish}
                    form={form}
                    body={<OpportunityTypeDetailsForm form={form} />}
                    onFinishFailed={onFormFailed}
                />

            )}
        </>
    );
};

export default DynamicPage;
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, message } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import { useCrudOperations } from '@/utils/api/useCrudOperation';
import service from '@/component/commons/service/service';
import Loader from '@/component/commons/loader/Loader';
import LeadStatusForm from '@/component/forms/crm-selling/LeadStatusForm';

interface DynamicPageProps {
    params: { id: string | null };
}

const DynamicPage: React.FC<DynamicPageProps> = ({ params }) => {
    const { currentPageMode, currentModule } = useSelector((state: any) => state.reduxData);
    const { updateItem, createItem, getById } = useCrudOperations(service.API_URL.leadStatus.listing);
    const { id = null } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.LEAD_STATUS }));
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
                isDynamicRoute
            />
            {loading && currentPageMode !== COMMON_TEXTS.ADD ? (
                <Loader />
                // <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                <CommonFormForTab
                    initialValues={formData}
                    onFinish={onFinish}
                    form={form}
                    body={<LeadStatusForm form={form} disabled={currentPageMode === COMMON_TEXTS.VIEW} />}
                    onFinishFailed={onFormFailed}
                />

            )}
        </>
    );
};

export default DynamicPage;
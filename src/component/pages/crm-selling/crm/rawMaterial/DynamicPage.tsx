// src/component/pages/crm/opportunityType/DynamicOpportunityType.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, message } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import service from '@/component/commons/service/service';
import { useCrudOperations } from '@/utils/api/useCrudOperation';
import Loader from '@/component/commons/loader/Loader';
import RawMaterialForm from '@/component/forms/crm-selling/RawMaterialForm';

interface DynamicPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'OT001' or 'new')
    };
}

const DynamicPage: React.FC<DynamicPageProps> = ({ params }) => {
    const { currentPageMode, currentModule } = useSelector((state: any) => state.reduxData);
    const { updateItem, createItem, getById } = useCrudOperations(service.API_URL.rawMaterials.listing);
    const { id = null } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<any>({});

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
            router.push(`/${currentModule}`);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.RAW_MATERIAL }));
        if (id) fetchData();
        else setLoading(false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const onFinish = async (values: any) => {
        try {
            await form.validateFields();
            if (currentPageMode === COMMON_TEXTS.EDIT && id) {
                const requestBody = { ...values, materialId: id, isActive: true };
                await updateItem(id, requestBody);
            } else {
                const requestBody = { ...values, isActive: true };
                await createItem(requestBody);
            }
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
            <CrmCommonHeader isDynamicRoute />
            {loading && currentPageMode !== COMMON_TEXTS.ADD ? (
                <Loader />
            ) : (
                <CommonFormForTab
                    initialValues={formData}
                    onFinish={onFinish}
                    form={form}
                    body={<RawMaterialForm form={form} disabled={currentPageMode === COMMON_TEXTS.VIEW} />}
                    onFinishFailed={onFormFailed}
                />
            )}
        </>
    );
};

export default DynamicPage;
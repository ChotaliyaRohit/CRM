// src/component/pages/crm/opportunityType/DynamicOpportunityType.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Spin, message } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import ItemSeriesDetailsForm from '@/component/forms/crm-selling/ItemSeriesDetailsForm';
import { useCrudOperations } from '@/utils/api/useCrudOperation';
import service from '@/component/commons/service/service';

interface DynamicPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'OT001' or 'new')
    };
}

const DynamicPage: React.FC<DynamicPageProps> = ({ params }) => {
      const { currentPageMode, currentModule } = useSelector((state: any) => state.reduxData);
    const { updateItem, createItem, getById } = useCrudOperations(service.API_URL.itemSeries.listing);
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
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
            dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.ITEM_SERIES }));
         if (id) fetchData();
            else setLoading(false);
        }, [id, dispatch, form, router]);
    
    
        const onFinish = async (values: any) => {
            try {
                await form.validateFields();
                if (currentPageMode === COMMON_TEXTS.EDIT && id) {
                    const requestBody = { ...values, itemSeriesId: id, isActive: true };
                    await updateItem(id, requestBody);
                } else {
                    await createItem(values);
                }
                router.push(`/${currentModule}`);
            } catch (error) {
                console.error('Error saving data:', error);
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
            />
            {loading && id !== 'new' ? (
                <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                <CommonFormForTab
                    shouldButtonShow={currentPageMode !== COMMON_TEXTS.VIEW}

                    initialValues={formData}
                    onFinish={onFinish}
                    form={form}
                    body={<ItemSeriesDetailsForm form={form} disabled={currentPageMode === COMMON_TEXTS.VIEW} />}
                    onFinishFailed={onFormFailed}
                />

            )}
        </>
    );
};

export default DynamicPage;
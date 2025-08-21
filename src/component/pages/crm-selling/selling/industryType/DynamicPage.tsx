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
import IndustryForm from '@/component/forms/crm-selling/IndustryDetailsForm';
import service from '@/component/commons/service/service';
import { useCrudOperations } from '@/utils/api/useCrudOperation';

interface DynamicCustomerPageProps {
    params: {
        id: string | null;
    };
}

const DynamicPage: React.FC<DynamicCustomerPageProps> = ({ params }) => {
    const { currentPageMode, currentModule } = useSelector((state: any) => state.reduxData);
    const { getData, updateItem, createItem, getById } = useCrudOperations(service.API_URL.industries.listing);
    const { id = null } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [selectOptions, setSelectOptions] = useState<any[]>([]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (id) {
                const data = await getById(id);
                form.setFieldsValue(data);
            } else {
                form.resetFields();
            }
        } catch (err) {
            message.error('Failed to load data.');
            router.push(`/${currentModule}`);
        } finally {
            setLoading(false);
        }
    };

    const fetchIndustries = async () => {
        setLoading(true);
        try {
            const data = await getData(service.API_URL.industries.listing);
            // This is the correct way to handle this data; it should only set the select options
            setSelectOptions(data);
        } catch (err) {
            message.error('Failed to load material types.');
            router.push(`/${currentModule}`);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.INDUSTRY_TYPE }));

        const initializeData = async () => {
            await fetchIndustries();
            if (id) {
                await fetchData();
            } else {
                setLoading(false);
            }
        };

        initializeData();
    }, [id]);

    const onFinish = async (values: any) => {
        try {
            const baseRequestBody = { ...values, isActive: true };

            if (currentPageMode === COMMON_TEXTS.EDIT && id) {
                const requestBody = { ...baseRequestBody, industryId: id };
                await updateItem(id, requestBody);
            } else {
                await createItem(baseRequestBody);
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
            <CrmCommonHeader
                isDynamicRoute={true}
            />
            {loading && id !== 'new' ? (
                <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                <CommonFormForTab
                    onFinish={onFinish}
                    form={form}
                    body={<IndustryForm form={form} selectOptions={selectOptions}/>}
                    onFinishFailed={onFormFailed}
                />
            )}
        </>
    );
};

export default DynamicPage;
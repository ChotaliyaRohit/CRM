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
import MaterialGradeDetailsForm from '@/component/forms/crm-selling/MaterialGradeDetailsForm';

interface DynamicPageProps {
    params: { id: string | null };
}

const DynamicPage: React.FC<DynamicPageProps> = ({ params }) => {
    const { currentPageMode, currentModule } = useSelector((state: any) => state.reduxData);
    const { getData, updateItem, createItem, getById } = useCrudOperations(service.API_URL.materialGrade.listing);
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

    const fetchMaterialType = async () => {
        setLoading(true);
        try {
            const data = await getData(service.API_URL.rawMaterials.listing);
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
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.MATERIAL_GRADE }));

        const initializeData = async () => {
            await fetchMaterialType();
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
                const requestBody = { ...baseRequestBody, materialGradeId: id };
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
            <CrmCommonHeader isDynamicRoute />
            {loading && currentPageMode !== COMMON_TEXTS.ADD ? (
                <Loader />
            ) : (
                <CommonFormForTab
                    form={form}
                    onFinish={onFinish}
                    body={<MaterialGradeDetailsForm form={form} disabled={currentPageMode === COMMON_TEXTS.VIEW} selectOptions={selectOptions} />}
                    onFinishFailed={onFormFailed}
                />
            )}
        </>
    );
};

export default DynamicPage;
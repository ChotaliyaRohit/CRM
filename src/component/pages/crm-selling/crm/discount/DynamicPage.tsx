// src/component/pages/masters/DynamicAttribute.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Spin, message } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { DUMMY_ATTRIBUTES } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import AttributeForm from '@/component/forms/crm-selling/AttributeForm';
import NewDiscountForm from '@/component/forms/crm-selling/DiscountForm';

interface DynamicPageProps {
    params: {
        id: string | null;
    };
}

const DynamicAttribute: React.FC<DynamicPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [attributeData, setAttributeData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.ATTRIBUTE }));
        const fetchAttribute = async () => {
            setLoading(true);
            const data = DUMMY_ATTRIBUTES.find(type => type.key === id);

            if (data) {
                setAttributeData(data);
                form.setFieldsValue(data);
            } else if (id === 'new') {
                setAttributeData({});
                form.resetFields();
            } else {
                // message.error('Attribute not found!');
                // router.push('/masters/attribute');
            }
            setLoading(false);
        };

        fetchAttribute();
    }, [id, dispatch, form, router]);

    const onFinish = async (values: any) => {
        try {
            await form.validateFields();
            console.log('Attribute Master Form Data:', values);
            message.success('Attribute saved successfully!');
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
            <CrmCommonHeader isDynamicRoute={true} />
            {loading && id !== 'new' ? (
                <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                <CommonFormForTab
                    shouldButtonShow={currentPageMode !== COMMON_TEXTS.VIEW}
                    initialValues={attributeData}
                    onFinish={onFinish}
                    form={form}
                    body={<NewDiscountForm form={form} disabled={currentPageMode === COMMON_TEXTS.VIEW} />}
                    onFinishFailed={onFormFailed}
                />
            )}
        </>
    );
};

export default DynamicAttribute;


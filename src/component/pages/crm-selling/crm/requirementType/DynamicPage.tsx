// src/component/pages/masters/DynamicRequirementTypeMaster.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Spin, message } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { DUMMY_REQUIREMENT_TYPE_DATA } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import RequirementTypeForm from '@/component/forms/crm-selling/RequirementTypeForm';

interface DynamicPageProps {
    params: {
        id: string | null;
    };
}

const DynamicRequirementTypeMaster: React.FC<DynamicPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [requirementTypeData, setRequirementTypeData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.REQUIREMENT_TYPE }));
        const fetchRequirementType = async () => {
            setLoading(true);
            const data = DUMMY_REQUIREMENT_TYPE_DATA.find(type => type.key === id);

            if (data) {
                setRequirementTypeData(data);
                form.setFieldsValue(data);
            } else if (id === 'new') {
                setRequirementTypeData({});
                form.resetFields();
            } else {
                // message.error('RequirementType not found!');
                // router.push('/masters/RequirementType-master');
            }
            setLoading(false);
        };

        fetchRequirementType();
    }, [id, dispatch, form, router]);

    const onFinish = async (values: any) => {
        try {
            await form.validateFields();
            console.log('RequirementType Master Form Data:', values);
            message.success('RequirementType saved successfully!');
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
                    initialValues={requirementTypeData}
                    onFinish={onFinish}
                    form={form}
                    body={<RequirementTypeForm form={form} disabled={currentPageMode === COMMON_TEXTS.VIEW} />}
                    onFinishFailed={onFormFailed}
                />
            )}
        </>
    );
};

export default DynamicRequirementTypeMaster;


// src/component/pages/masters/DynamicProcessMaster.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Spin, message } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { DUMMY_INSTRUMEENT, DUMMY_PARAMETER } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import InstrumentMasterForm from '@/component/forms/crm-selling/InstrumentMasterForm';

interface DynamicPageProps {
    params: {
        id: string | null;
    };
}

const DynamicInstrumentMaster: React.FC<DynamicPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [parameterData, setInstrumentData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.INSTRUMEENT_MASTER }));
        const fetchProcess = async () => {
            setLoading(true);
            const data = DUMMY_INSTRUMEENT.find(type => type.key === id);

            if (data) {
                setInstrumentData(data);
                form.setFieldsValue(data);
            } else if (id === 'new') {
                setInstrumentData({});
                form.resetFields();
            } else {
                // message.error('Instrument not found!');
                // router.push('/masters/process-master');
            }
            setLoading(false);
        };

        fetchProcess();
    }, [id, dispatch, form, router]);

    const onFinish = async (values: any) => {
        try {
            await form.validateFields();
            console.log('Instrument Master Form Data:', values);
            message.success('Instrument saved successfully!');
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
                    initialValues={parameterData}
                    onFinish={onFinish}
                    form={form}
                    body={<InstrumentMasterForm form={form} disabled={currentPageMode === COMMON_TEXTS.VIEW} />}
                    onFormSubmitFailed={onFormFailed}
                />
            )}
        </>
    );
};

export default DynamicInstrumentMaster;


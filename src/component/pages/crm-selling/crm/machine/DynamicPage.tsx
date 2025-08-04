
// src/component/pages/masters/DynamicMachine.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Spin, message } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { DUMMY_MACHINES } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import MachineForm from '@/component/forms/crm-selling/MachineForm';

interface DynamicPageProps {
    params: {
        id: string | null;
    };
}

const DynamicPage: React.FC<DynamicPageProps> = ({ params }) => {
    const { id } = params;
    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [machineData, setMachineData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.MACHINE }));
        const fetchMachine = async () => {
            setLoading(true);
            const data = DUMMY_MACHINES.find(type => type.key === id);

            if (data) {
                setMachineData(data);
                form.setFieldsValue(data);
            } else if (id === 'new') {
                setMachineData({});
                form.resetFields();
            } else {
                // message.error('Machine not found!');
                // router.push('/masters/machine');
            }
            setLoading(false);
        };

        fetchMachine();
    }, [id, dispatch, form, router]);

    const onFinish = async (values: any) => {
        try {
            await form.validateFields();
            console.log('Machine Form Data:', values);
            message.success('Machine saved successfully!');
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
                    initialValues={machineData}
                    onFinish={onFinish}
                    form={form}
                    body={<MachineForm form={form} disabled={currentPageMode === COMMON_TEXTS.VIEW} />}
                    onFormSubmitFailed={onFormFailed}
                />
            )}
        </>
    );
};

export default DynamicPage;
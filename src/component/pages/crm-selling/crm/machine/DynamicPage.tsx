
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
import { useCrudOperations } from '@/utils/api/useCrudOperation';
import service from '@/component/commons/service/service';

interface DynamicPageProps {
    params: {
        id: string | null;
    };
}

const DynamicPage: React.FC<DynamicPageProps> = ({ params }) => {
    const { currentPageMode, currentModule } = useSelector((state: any) => state.reduxData);
    const { updateItem, createItem, getById } = useCrudOperations(service.API_URL.machine.listing);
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
           dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.MACHINE }));
           if (id) fetchData();
           else setLoading(false);
           // eslint-disable-next-line react-hooks/exhaustive-deps
       }, [id]);
   
       const onFinish = async (values: any) => {
           try {
               await form.validateFields();
               const baseRequestBody = { ...values, isActive: true };
   
               if (currentPageMode === COMMON_TEXTS.EDIT && id) {
                   const requestBody = { ...baseRequestBody, machineId: id };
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
        console.error('Form submission failed:', errorInfo);
        message.error('Form submission failed. Please check inputs.');
    };

    return (
        <>
            <CrmCommonHeader isDynamicRoute={true} />
            {loading && id !== 'new' ? (
                <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                <CommonFormForTab
                    initialValues={formData}
                    shouldButtonShow={currentPageMode !== COMMON_TEXTS.VIEW}
                    onFinish={onFinish}
                    form={form}
                    body={<MachineForm form={form} disabled={currentPageMode === COMMON_TEXTS.VIEW} />}
                    onFinishFailed={onFormFailed}
                />
            )}
        </>
    );
};

export default DynamicPage;
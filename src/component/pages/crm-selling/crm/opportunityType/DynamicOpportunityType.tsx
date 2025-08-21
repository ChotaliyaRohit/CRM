// src/component/pages/crm/opportunityType/DynamicOpportunityType.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Spin, message, Layout } from 'antd/es';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import OpportunityTypeDetailsForm from '@/component/forms/crm-selling/OpportunityTypeDetailsForm';
import { DUMMY_OPPORTUNITY_TYPE_ITEMS } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import { useCrudOperations } from '@/utils/api/useCrudOperation';
import service from '@/component/commons/service/service';

interface DynamicOpportunityTypePageProps {
    params: {
        id: string | null; // The dynamic ID from the URL (e.g., 'OT001' or 'new')
    };
}

const DynamicOpportunityTypePage: React.FC<DynamicOpportunityTypePageProps> = ({ params }) => {
    const { currentPageMode, currentModule } = useSelector((state: any) => state.reduxData);
    const { updateItem, createItem, getById } = useCrudOperations(service.API_URL.opportunityTypes.listing);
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
                     console.error('Error fetching data:', err);
                     message.error('Failed to load data.');
                     router.push(`/${currentModule}`);
                 } finally {
                     setLoading(false);
                 }
             };
     
         useEffect(() => {
             dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.OPPORTUNITY_TYPE }));
             if (id) fetchData();
             else setLoading(false);
         }, [id]);
     
     
         const onFinish = async (values: any) => {
             try {
                 await form.validateFields();
                 if (currentPageMode === COMMON_TEXTS.EDIT && id) {
                     const requestBody = { ...values, marketSegmentId: id, isActive: true };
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
                addBtnTitle={id === 'new' ? 'Add Opportunity Type' : 'Edit Opportunity Type'}
            />
            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                {loading && id !== 'new' ? (
                    <Spin size="large" className="flex justify-center items-center h-full" />
                ) : (
                    <div >
                        <CommonFormForTab
                            initialValues={formData}
                            onFinish={onFinish}
                            form={form}
                            body={<OpportunityTypeDetailsForm form={form} />}
                            onFinishFailed={onFormFailed}
                        />
                    </div>

                )}
            </Layout>
        </>
    );
};

export default DynamicOpportunityTypePage;
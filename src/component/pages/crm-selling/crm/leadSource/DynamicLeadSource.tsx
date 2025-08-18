'use client'
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CrmCommonHeader from '../../CrmCommonHeader';
import LeadSourceDetailsForm from '@/component/forms/crm-selling/LeadSourceDetailsForm';
import {  Spin, Form,  message } from 'antd/es';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import { useCrudOperations } from '@/utils/api/useCrudOperation';
import service from '@/component/commons/service/service';
interface LeadSourceDetailsPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL
    };
}
const DynamicLeadSourcePage: React.FC<LeadSourceDetailsPageProps> = ({ params }) => {
    console.log('ID:', params);
    const id = params.id;

    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState<any>({});
    const { currentPageMode, currentModule } = useSelector((state: any) => state.reduxData);
    const { updateItem, createItem, getById } = useCrudOperations(service.API_URL.leadSource.listing);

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
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.LEAD_SOURCE }));
        if (id) fetchData();
        else setLoading(false);
    }, [id]);



        const onFinish = async (values: any) => {
            try {
                await form.validateFields();
                if (currentPageMode === COMMON_TEXTS.EDIT && id) {
                    const requestBody = { ...values, leadSourceId: id, isActive: true };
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
            <CrmCommonHeader isDynamicRoute={true} />
            {loading && id !== 'new' ? (
                <Spin size="large" className="flex justify-center items-center h-full" />
            ) : (
                <div >
                    <CommonFormForTab
                        initialValues={formData}
                        onFinish={onFinish}
                        form={form}
                        body={<LeadSourceDetailsForm form={form} />}
                        onFinishFailed={onFormFailed}
                    />
                </div>

            )}
        </>
    )
}

export default DynamicLeadSourcePage;
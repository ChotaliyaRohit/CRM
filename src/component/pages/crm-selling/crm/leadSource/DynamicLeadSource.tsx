'use client'
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import CrmCommonHeader from '../../CrmCommonHeader';
import LeadSourceDetailsForm from '@/component/forms/crm-selling/LeadSourceDetailsForm';
import { Layout, Spin, Form, Button, message } from 'antd/es';
import { DUMMY_LEAD_SOURCE_ITEMS } from '@/dummyData';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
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
    const [leadSourceData, setLeadSourceData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.LEAD_SOURCE }));
        const fetchLeadSource = async () => {
            setLoading(true);
            const data = DUMMY_LEAD_SOURCE_ITEMS.find(source => source.key == id);
            console.log('data', data, id);

            if (data) {
                setLeadSourceData(data);
                form.setFieldsValue(data);
            } else if (id === 'new') {
                setLeadSourceData({});
                form.resetFields();
            }

            setLoading(false);
        };

        id ? fetchLeadSource() : setLoading(false);
    }, [id, dispatch, form, router]);


    const onFinish = async (values: any) => {
        try {
            await form.validateFields();
            console.log('Contract Form Data:', values);
            message.success('Contract saved successfully!');
            // Implement your API call here to save the contract data
        } catch (errorInfo) {
            console.error('Validation Failed:', errorInfo);
            message.error('Please fill in all required fields.');
        }
    };

    const onFormFailed = (errorInfo: any) => {
        console.error('Form submission failed:', errorInfo);
        message.error('Form submission failed. Please check inputs.');
    };
    return (
        <>
            <CrmCommonHeader isDynamicRoute={true} />
            <Layout style={{ minHeight: '100vh', marginTop: '20px' }} className='gap-4 bg-transparent layout-main'>
                {loading && id !== 'new' ? (
                    <Spin size="large" className="flex justify-center items-center h-full" />
                ) : (
                    <div >
                        <CommonFormForTab
                            initialValues={leadSourceData}
                            onFinish={onFinish}
                            form={form}
                            body={<LeadSourceDetailsForm form={form} />}
                            onFormSubmitFailed={onFormFailed}
                        />
                    </div>

                )}
            </Layout>
        </>
    )
}

export default DynamicLeadSourcePage;
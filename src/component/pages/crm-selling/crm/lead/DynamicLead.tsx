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
import LeadForm from '@/component/forms/crm-selling/LeadForm';
interface LeadSourceDetailsPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL
    };
}
const DynamicLead: React.FC<LeadSourceDetailsPageProps> = ({ params }) => {

    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [leadSourceData, setLeadSourceData] = useState<any | null>(null);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.LEAD }));
        const fetchLeadSource = async () => {
            setLoading(true);
            const data = DUMMY_LEAD_SOURCE_ITEMS.find(source => source.key == id);
            console.log('data', data, id);

            if (data) {
                setLeadSourceData(data);
                form.setFieldsValue(data);
            } 

            setLoading(false);
        };

        // id ? fetchLeadSource() : setLoading(false);
    }, [form, router]);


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
                {loading  ? (
                    <Spin size="large" className="flex justify-center items-center h-full" />
                ) : (
                    <div >
                        <CommonFormForTab
                            initialValues={leadSourceData}
                            onFinish={onFinish}
                            form={form}
                            body={<LeadForm form={form} />}
                            onFormSubmitFailed={onFormFailed}
                        />
                    </div>

                )}
            </Layout>
        </>
    )
}

export default DynamicLead;
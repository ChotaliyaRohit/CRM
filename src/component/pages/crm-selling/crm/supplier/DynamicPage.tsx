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
import { TabWiseCrmModules } from '../../TabWiseCrmModules';
interface LeadSourceDetailsPageProps {
    params: {
        id: string | null; // The dynamic ID from the URL
    };
}
const DynamicLead: React.FC<LeadSourceDetailsPageProps> = ({ params }) => {

    const router = useRouter();
    const dispatch = useDispatch();
    const [form] = Form.useForm();

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.SUPPLIER }));
    }, [form, router]);



    const onFormFailed = (errorInfo: any) => {
        console.error('Form submission failed:', errorInfo);
        message.error('Form submission failed. Please check inputs.');
    };
    return (
        <>
            <CrmCommonHeader isDynamicRoute={true} fromModule={MODULES.SUPPLIER}/>
            <TabWiseCrmModules fromModule={MODULES.SUPPLIER} defaultKey={MODULES.SUPPLIER_DETAILS} />
           
        </>
    )
}

export default DynamicLead;
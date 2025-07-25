'use client'

import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import CrmCommonHeader from '../../CrmCommonHeader';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab'; // Using CommonFormForTab for a single form
import { Form, message } from 'antd/es';
import ContactDetailsForm from '@/component/forms/crm-selling/ContactDetailsForm';

const DynamicContact = () => {
    const { eventType } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [form] = Form.useForm(); // Initialize form instance

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.CONTACT })); // Set current module
    }, [eventType, pathname, dispatch]);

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
            <CrmCommonHeader isDynamicRoute={true} breadCum={capitalizeFirstLetter(eventType)} />
            <div style={{ marginTop: "20px" }}>
                <CommonFormForTab
                    onFinish={onFinish}
                    form={form}
                    body={<ContactDetailsForm form={form} />}
                    onFormSubmitFailed={onFormFailed}
                />
            </div>
        </>
    )
}

export default DynamicContact;
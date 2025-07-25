// src/component/forms/EmailGroupDetailsForm.tsx
import React, { useState } from 'react';
import { Typography, Skeleton, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import { DUMMY_CAMPAIGN_SCHEDULES } from '@/dummyData';
import { commonOptions } from '@/utils/constant';
import Datepicker from '@/component/commons/commondatepicker/datepicker';
import SelectBox from '@/component/commons/selectbox/selectbox';


const { Title } = Typography;

interface CampaignDetailsFormProps {
    form: any; // Ant Design form instance
    disabled: boolean
}
const EmailGroupDetailsForm: React.FC<CampaignDetailsFormProps> = ({ form, disabled }) => {
    const [campaignScheduleData, setCampaignScheduleData] = useState<any[]>(DUMMY_CAMPAIGN_SCHEDULES);
    const [selectedKeys, setSelectedKeys] = useState<Record<string, React.Key[]>>({
        campaignSchedules: [],
    });

    const handleRowSelect = (type: 'campaignSchedules') => (keys: React.Key[]) => {
        setSelectedKeys(prev => ({ ...prev, [type]: keys }));
    };

    const handleAddRow = (type: 'campaignSchedules') => {
        if (type === 'campaignSchedules') {
            const newRow = {
                key: `${campaignScheduleData.length + 1}`,
                no: campaignScheduleData.length + 1,
                emailTemplate: '',
                sendAfterDays: 0,
            };
            const updated = [...campaignScheduleData, newRow];
            setCampaignScheduleData(updated);
            form.setFieldsValue({ campaignSchedules: updated });
        }
    };

    const handleSaveScheduleInlineEdit = (type: 'campaignSchedules') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                setCampaignScheduleData(prev =>
                    prev.map(row => (row.key === updatedRecord.key ? updatedRecord : row))
                );
                form.setFieldsValue({
                    campaignSchedules: campaignScheduleData.map(row =>
                        row.key === updatedRecord.key ? updatedRecord : row
                    ),
                });
                message.success(`Schedule row ${updatedRecord.no} saved successfully!`);
                resolve();
            }, 300);
        });
    };

    return (
        <div className="p-4">

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4"> {/* Adjusted grid for flexibility */}
                <Skeleton active={true} loading={false}>
                    <InputBox
                        disabled={disabled}
                        label="Title"
                        name="title"
                        inputPlaceholder="Enter Title"
                        rules={[{ required: true, message: 'Title is required!' }]}
                        max={100}
                    />
                    <InputBox
                        disabled={disabled}
                        label='Total Subscribers'
                        name="totalSubscribers"
                        inputPlaceholder="Total Subscribers"
                        validateAsNumber={true}
                        max={18}
                    />
                    <SelectBox
                        disabled={disabled}
                        label="Confirmation Email Template"
                        name="confirmationEmailTemplate"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Replace with actual email templates options
                        selectPlaceholder="Select Confirmation Email Template"
                        required={false} // Adjust required based on your logic
                    />

                    <SelectBox
                        disabled={disabled}
                        label="Welcome Email Template"
                        name="welcomeEmailTemplate"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Replace with actual email templates options
                        selectPlaceholder="Select Welcome Email Template"
                        required={false} // Adjust required based on your logic
                    />

                    <InputBox
                        disabled={disabled}
                        label="Welcome URL"
                        name="welcomeURL"
                        inputPlaceholder="Enter Welcome URL"
                        rules={[{ type: 'url', message: 'Please enter a valid URL!' }]} // Basic URL validation
                        max={255}
                    />
                    {/* 
                    <InputBox
                        label="Campaign Name"
                        name="campaignName"
                        inputPlaceholder="Enter Campaign Name"
                        rules={[{ required: true, message: 'Campaign Name is required!' }]}
                        max={100}
                    />

                    <SelectBox
                        label="Email Campaign For"
                        name="emailCampaignFor"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions}
                        selectPlaceholder="Select Email Campaign For"
                        required={true}
                    />

                    <SelectBox
                        label="Recipient"
                        name="recipient"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions}
                        selectPlaceholder="Select recipient"
                        required={true}
                    />

                    <Datepicker
                        label="Start Date"
                        name="startDate"
                        required={true}
                        showTime={false}
                        format="DD-MMM-YYYY"
                        placeholder="Select date"
                    /> */}

                    {/* Sender -  your original code */}
                    {/* <SelectBox
                        label="Sender"
                        name="sender"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions}
                        selectPlaceholder="Select sender"
                        required={false}
                    /> */}
                </Skeleton>
            </div>
        </div>

    );
};

export default EmailGroupDetailsForm;
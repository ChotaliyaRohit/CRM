// src/component/forms/AppointmentQuickAddForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import Datepicker from '@/component/commons/commondatepicker/datepicker';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant';

const EmailCampaignQuickAddForm = () => {

    return (
        <>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Campaign Name"
                        name="campaignName"
                        inputPlaceholder="Enter Campaign Name"
                        rules={[{ required: true, message: 'Campaign Name is required!' }]}
                        max={100}
                    /> <SelectBox
                        label="Email Campaign For"
                        name="emailCampaignFor"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Example: List of users
                        selectPlaceholder="Select Email Campaign For"
                        required={true}
                    /> <SelectBox
                        label="Recipient"
                        name="recipient"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Example: List of users
                        selectPlaceholder="Select recipient"
                        required={true}
                    />  <Datepicker
                        label="Start Date"
                        name="startDate"
                        required={true}
                        showTime={false} // Allows time selection
                        format="DD-MMM-YYYY"
                        placeholder="Select date"
                    />
                </Skeleton>

            </div>

        </>
    );
};

export default EmailCampaignQuickAddForm;

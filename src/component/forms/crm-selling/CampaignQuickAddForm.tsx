// src/component/forms/AppointmentQuickAddForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const CampaignQuickAddForm = () => {

    return (
        <>
            <div className="grid grid-cols-1 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Campaign Name"
                        name="campaignName"
                        inputPlaceholder="Enter Campaign Name"
                        rules={[{ required: true, message: 'Campaign Name is required!' }]}
                        max={100}
                    />
                </Skeleton>
            </div>

        </>
    );
};

export default CampaignQuickAddForm;
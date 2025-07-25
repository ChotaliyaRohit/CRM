// src/component/forms/filters/ContactFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming commonOptions exists

const ContactFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4"> {/* Adjusted to 4 columns for consistency */}
            <Skeleton active={true} loading={false}>
                {/* ID - from image_7033d1.png */}
                <InputBox name="contactIdFilter" inputPlaceholder="Enter ID" />

                {/* Full Name - from image_7033d1.png */}
                <InputBox name="fullNameFilter" inputPlaceholder="Enter Full Name" />

                {/* Status - from image_7033d1.png */}
                <SelectBox
                    name="contactStatusFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Active', 'Passive'].includes(opt.label))} // Example statuses for contacts
                    selectPlaceholder="Select Status"
                />

                {/* You can add more quick filters here if needed later, e.g., Email, Phone */}
                {/* <InputBox label="Email" name="emailFilter" inputPlaceholder="Enter Email" /> */}
                {/* <InputBox label="Phone" name="phoneFilter" inputPlaceholder="Enter Phone" /> */}
            </Skeleton>
        </div>
    );
};

export default ContactFilterForm;
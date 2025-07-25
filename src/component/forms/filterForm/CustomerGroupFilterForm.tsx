// src/component/forms/filters/CustomerGroupFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming options for parent customer group

const CustomerGroupFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="assignedToFilter" inputPlaceholder="Enter Assigned To" />
                <InputBox name="customerGroupIdFilter" inputPlaceholder="Enter ID" />
                <InputBox name="customerGroupNameFilter" inputPlaceholder="Enter Name" />
                <SelectBox
                    keyField='value'
                    valueField='label'
                    name="parentCustomerGroupFilter"
                    selectOptions={commonOptions}
                    // selectOptions={commonOptions.filter(opt => ['All Customer Groups', 'Government', 'Non-Profit', 'Commercial', 'Individual'].includes(opt.label))}
                    selectPlaceholder="Select Parent Group"
                />
                <SelectBox
                    keyField='value'
                    valueField='label'
                    name="isGroupFilter"
                    selectOptions={commonOptions}
                    // selectOptions={[{ label: 'Yes', value: true }, { label: 'No', value: false }]}
                    selectPlaceholder="Select Option"
                />
            </Skeleton>
        </div>
    );
};

export default CustomerGroupFilterForm;
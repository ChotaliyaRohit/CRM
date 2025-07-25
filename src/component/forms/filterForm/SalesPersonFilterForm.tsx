// src/component/forms/filters/SalesPersonFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // For Status options

const SalesPersonFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="assignedToFilter" inputPlaceholder="Enter Assigned To" />
                <InputBox name="salesPersonIdFilter" inputPlaceholder="Enter ID" />
                <SelectBox
                    keyField='value'
                    valueField='label'

                    name="statusFilter"
                    selectOptions={commonOptions.filter(opt => ['Enabled', 'Disabled'].includes(opt.label))}
                    selectPlaceholder="Select Status"
                />
                <InputBox name="salesPersonNameFilter" inputPlaceholder="Enter Name" />
                <InputBox name="parentSalesPersonFilter" inputPlaceholder="Enter Parent Name" />
                <InputBox name="salesTeamFilter" inputPlaceholder="Enter Sales Team" />
            </Skeleton>
        </div>
    );
};

export default SalesPersonFilterForm;
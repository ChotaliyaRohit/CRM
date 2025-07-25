// src/component/forms/filters/SalesPartnerFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // For Status options

const SalesPartnerFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="assignedToFilter" inputPlaceholder="Enter Assigned To" />
                <InputBox name="salesPartnerIdFilter" inputPlaceholder="Enter ID" />
                <InputBox name="titleFilter" inputPlaceholder="Enter Title" />
                <InputBox name="customerFilter" inputPlaceholder="Enter Customer" />
                <InputBox name="companyFilter" inputPlaceholder="Enter Company" />
                <SelectBox
                    keyField='value'
                    valueField='label'

                    name="statusFilter"
                    selectOptions={commonOptions.filter(opt => ['Active', 'Inactive', 'On Hold'].includes(opt.label))}
                    selectPlaceholder="Select Status"
                />
            </Skeleton>
        </div>
    );
};

export default SalesPartnerFilterForm;
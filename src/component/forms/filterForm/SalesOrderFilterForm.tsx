// src/component/forms/filters/SalesOrderFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // For dropdown options
import Datepicker from '@/component/commons/commondatepicker/datepicker';

const SalesOrderFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="assignedToFilter" inputPlaceholder="Enter Assigned To" />
                <InputBox name="salesOrderIdFilter" inputPlaceholder="Enter ID" />
                <InputBox name="customerFilter" inputPlaceholder="Enter Customer" />
                {/* <InputBox name="customerNameFilter" inputPlaceholder="Enter Customer Name" /> */}
                <Datepicker name="dateFilter" placeholder="Select Date" />
                <InputBox name="companyFilter" inputPlaceholder="Enter Company" />

                <SelectBox
                    keyField='label'
                    valueField='value'
                    name="billingStatusFilter"
                    selectOptions={commonOptions.filter(opt => ['To Bill', 'Billed', 'Partially Billed'].includes(opt.label))}
                    selectPlaceholder="Select Status"
                />
            </Skeleton>
        </div>
    );
};

export default SalesOrderFilterForm;
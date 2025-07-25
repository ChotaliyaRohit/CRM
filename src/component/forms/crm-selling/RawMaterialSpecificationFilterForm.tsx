// src/component/forms/filters/RawMaterialSpecificationFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming options for customer

const RawMaterialSpecificationFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <SelectBox
                    keyField="value"
                    valueField="label"
                    name="selectCustomer"
                    selectOptions={commonOptions.filter(opt => ['John', 'Mark', 'Jane'].includes(opt.label))}
                    selectPlaceholder="Select Customer"
                />
                <InputBox name="searchText" inputPlaceholder="Search..." />
            </Skeleton>
        </div>
    );
};

export default RawMaterialSpecificationFilterForm;
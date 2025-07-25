// src/component/forms/filters/DealerFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // For dealer group and territory options

const DealerFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox  name="dealerIdFilter" inputPlaceholder="Enter ID" />
                <InputBox  name="dealerNameFilter" inputPlaceholder="Enter Dealer Name" />
                <SelectBox
                    
                    name="dealerGroupFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Premium', 'Standard', 'Associate'].includes(opt.label))}
                    selectPlaceholder="Select Group"
                />
                <SelectBox
                    
                    name="territoryFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['North India', 'South India', 'East India', 'West India'].includes(opt.label))}
                    selectPlaceholder="Select Territory"
                />
            </Skeleton>
        </div>
    );
};

export default DealerFilterForm;
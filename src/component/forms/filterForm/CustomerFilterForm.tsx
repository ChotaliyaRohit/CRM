// src/component/forms/filters/CustomerFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // For customer group and territory options

const CustomerFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                {/* ID - from image_88c11e.png */}
                <InputBox name="customerIdFilter" inputPlaceholder="Enter ID" />

                {/* Customer Name - from image_88c11e.png */}
                <InputBox name="customerNameFilter" inputPlaceholder="Enter Customer Name" />

                {/* Customer Group - from image_88c11e.png */}
                <SelectBox
                    name="customerGroupFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Enterprise', 'SMB', 'Startup'].includes(opt.label))}
                    selectPlaceholder="Select Group"
                />

                {/* Territory - from image_88c11e.png */}
                <SelectBox
                    name="territoryFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['North America', 'Europe', 'Asia', 'South America'].includes(opt.label))}
                    selectPlaceholder="Select Territory"
                />
            </Skeleton>
        </div>
    );
};

export default CustomerFilterForm;
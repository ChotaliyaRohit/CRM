// src/component/forms/filters/RollerTypeFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming options for roller types

const RollerTypeFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <SelectBox
                    keyField='value'
                    valueField='label'
                    name="selectRollerType"
                    selectOptions={commonOptions.filter(opt => ['Tapered', 'Cylindrical', 'Spherical'].includes(opt.label))}
                    selectPlaceholder="Select Roller Type"
                />
                <InputBox name="searchText" inputPlaceholder="Search..." />
            </Skeleton>
        </div>
    );
};

export default RollerTypeFilterForm;
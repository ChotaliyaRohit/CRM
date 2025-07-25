// src/component/forms/filters/TerritoryFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming options for parent territory and territory manager

const TerritoryFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="assignedToFilter" inputPlaceholder="Enter Assigned To" />
                <InputBox name="territoryIdFilter" inputPlaceholder="Enter ID" />
                <InputBox name="territoryNameFilter" inputPlaceholder="Enter Territory Name" />
                <SelectBox
                    keyField='value'
                    valueField='label'
                    name="parentTerritoryFilter"
                    selectOptions={commonOptions.filter(opt => ['All Territories', 'North Region', 'South Region'].includes(opt.label))}
                    selectPlaceholder="Select Parent Territory"
                />
                <SelectBox
                    keyField='value'
                    valueField='label'
                    name="isGroupFilter"
                    selectOptions={[{ label: 'Yes', value: 'true' }, { label: 'No', value: 'false' }]}
                    selectPlaceholder="Select Option"
                />
                <InputBox name="territoryManagerFilter" inputPlaceholder="Enter Manager Name" />
            </Skeleton>
        </div>
    );
};

export default TerritoryFilterForm;
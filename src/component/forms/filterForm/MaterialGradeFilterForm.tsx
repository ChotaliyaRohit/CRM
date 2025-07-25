// src/component/forms/filters/MaterialGradeFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming options for material grades

const MaterialGradeFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <SelectBox keyField='value' valueField='label'
                    name="selectGrade"
                    selectOptions={commonOptions.filter(opt => ['EN8', 'EN10', 'SS304'].includes(opt.label))}
                    selectPlaceholder="Select Grade"
                />
                <InputBox name="searchText" inputPlaceholder="Search..." />
            </Skeleton>
        </div>
    );
};

export default MaterialGradeFilterForm;
// src/component/forms/filters/DepartmentMasterFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming options for department and HOD

const DepartmentMasterFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <SelectBox
                    keyField='value'
                    valueField='label'
                    name="selectDepartment"
                    selectOptions={commonOptions.filter(opt => ['Grinding', 'Heat Treatment', 'Dispatch & Logistics', 'Engineering & Maintenance', 'Header', 'Maintenance', 'Purchase - Store', 'Quality', 'Tool Room'].includes(opt.label))}
                    selectPlaceholder="Select Department"
                />
                <SelectBox
                    keyField='value'
                    valueField='label'
                    name="selectHOD"
                    selectOptions={commonOptions.filter(opt => ['A-01', 'GMM-01', 'HR-01', 'HT-01', 'L-01', 'M-01', 'MR-01', 'P-01'].includes(opt.label))}
                    selectPlaceholder="Select HOD"
                />
                <InputBox name="searchText" inputPlaceholder="Search..." />
            </Skeleton>
        </div>
    );
};

export default DepartmentMasterFilterForm;
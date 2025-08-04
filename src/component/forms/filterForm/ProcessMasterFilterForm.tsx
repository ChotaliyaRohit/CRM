// src/component/forms/filters/ProcessMasterFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const ProcessMasterFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="processNameFilter" inputPlaceholder="Enter Process Name" />
                <InputBox name="descriptionFilter" inputPlaceholder="Enter Description" />
            </Skeleton>
        </div>
    );
};

export default ProcessMasterFilterForm;

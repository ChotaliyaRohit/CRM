// src/component/forms/filters/ParameterMasterFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const ParameterMasterFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-3 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="processNameFilter" inputPlaceholder="Enter Parameter Name" />
                <InputBox name="descriptionFilter" inputPlaceholder="Enter Description" />
                <InputBox name="instrumentFilter" inputPlaceholder="Enter Instrument" />
            </Skeleton>
        </div>
    );
};

export default ParameterMasterFilterForm;

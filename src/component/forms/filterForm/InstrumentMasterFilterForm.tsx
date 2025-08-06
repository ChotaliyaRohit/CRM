// src/component/forms/filters/InstrumentMasterFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const InstrumentMasterFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-3 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="instrumentFilter" inputPlaceholder="Enter Instrument" />
                <InputBox name="descriptionFilter" inputPlaceholder="Enter Description" />
            </Skeleton>
        </div>
    );
};

export default InstrumentMasterFilterForm;

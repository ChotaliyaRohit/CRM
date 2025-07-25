// src/component/forms/filters/MarketSegmentFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const MarketSegmentFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="marketSegmentIdFilter" inputPlaceholder="Enter ID" />
                <InputBox name="segmentNameFilter" inputPlaceholder="Enter Market Segment Name" />
            </Skeleton>
        </div>
    );
};

export default MarketSegmentFilterForm;
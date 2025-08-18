// src/component/forms/MarketSegmentDetailsForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';


interface MarketSegmentDetailsFormProps {
    form: any; // Ant Design form instance
}

const MarketSegmentDetailsForm: React.FC<MarketSegmentDetailsFormProps> = ({ form }) => {
    return (
        <div >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Market Segment"
                        name="name"
                        inputPlaceholder="Enter Market Segment Name"
                        max={100}
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default MarketSegmentDetailsForm;
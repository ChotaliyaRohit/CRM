// src/component/forms/MarketSegmentDetailsForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface MarketSegmentDetailsFormProps {
    form: any; // Ant Design form instance
}

const MarketSegmentDetailsForm: React.FC<MarketSegmentDetailsFormProps> = ({ form }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Market Segment"
                        name="segmentName"
                        inputPlaceholder="Enter Market Segment Name"
                        rules={[{ required: true, message: 'Market Segment Name is required!' }]}
                        max={100}
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default MarketSegmentDetailsForm;
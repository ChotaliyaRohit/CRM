// src/component/forms/SalesStageDetailsForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface SalesStageDetailsFormProps {
    form: any; // Ant Design form instance
}

const SalesStageDetailsForm: React.FC<SalesStageDetailsFormProps> = ({ form }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Stage Name"
                        name="stageName"
                        inputPlaceholder="Enter Stage Name"
                        rules={[{ required: true, message: 'Stage Name is required!' }]}
                        max={100}
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default SalesStageDetailsForm;
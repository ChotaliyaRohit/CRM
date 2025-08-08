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
        <div >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Stage Name"
                        name="stageName"
                        inputPlaceholder="Enter Stage Name"
                        required
                        max={100}
                    />
                    <InputBox
                        inputPlaceholder="Enter description"
                        rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        isTextArea
                        label="Description"
                        name="description"
                        max={500}
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default SalesStageDetailsForm;
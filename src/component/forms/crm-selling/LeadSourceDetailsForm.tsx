// src/component/forms/LeadSourceDetailsForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import CKEditorField from '@/component/commons/CKEditor/CKEditorField';

const { Title } = Typography;

interface LeadSourceDetailsFormProps {
    form: any; // Ant Design form instance
}

const LeadSourceDetailsForm: React.FC<LeadSourceDetailsFormProps> = ({ form }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Source Name"
                        name="sourceName"
                        inputPlaceholder="Enter Source Name"
                        rules={[{ required: true, message: 'Source Name is required!' }]}
                        max={100}
                    />
                </Skeleton>
            </div>

            <Title level={4} className="mt-8 mb-4">Details</Title>
            <div className="grid grid-cols-1 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <CKEditorField
                        label="Source Details" // Label for the editor field
                        name="sourceDetails"
                        required={false} // Adjust as needed
                        height="400px" // Recommended height
                        placeholder="Enter lead source details..."
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default LeadSourceDetailsForm;
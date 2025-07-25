// src/component/forms/OpportunityTypeDetailsForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface OpportunityTypeDetailsFormProps {
    form: any; // Ant Design form instance
}

const OpportunityTypeDetailsForm: React.FC<OpportunityTypeDetailsFormProps> = ({ form }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Name"
                        name="name"
                        inputPlaceholder="Enter Name"
                        rules={[{ required: true, message: 'Name is required!' }]}
                        max={100}
                    />
                </Skeleton>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-4 mt-6">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        inputPlaceholder="Enter description"
                        rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        isTextArea
                        label="Description"
                        name="description"
                        max={500}
                    />

                    <InputBox
                        label="Display Order"
                        name="displayOrder"
                        required
                        inputPlaceholder="Enter display order"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={5}
                        rules={[
                            {
                                pattern: /^[0-9]*$/,
                                message: 'Only numeric characters are allowed',
                            },
                        ]}
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default OpportunityTypeDetailsForm;
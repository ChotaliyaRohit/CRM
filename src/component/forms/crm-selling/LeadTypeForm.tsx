// src/component/forms/LeadTypeDetailsForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface LeadTypeDetailsFormProps {
    form: any; // Ant Design form instance
    disabled?: boolean; // Optional prop to disable the form fields
}

const LeadTypeDetailsForm: React.FC<LeadTypeDetailsFormProps> = ({ form, disabled }) => {
    return (
        <div >
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        disabled={disabled}
                        label="Name"
                        name="name"
                        inputPlaceholder="Enter Name"
                        required max={100}
                    />
                    <InputBox
                        disabled={disabled}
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

            <div className="grid grid-cols-1 gap-x-6 gap-y-4 mt-6">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        disabled={disabled}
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

export default LeadTypeDetailsForm;
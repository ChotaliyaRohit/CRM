// src/component/forms/LeadStatusForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface LeadStatusFormProps {
    form: any; // Ant Design form instance
    disabled?: boolean
}

const LeadStatusForm: React.FC<LeadStatusFormProps> = ({ form, disabled }) => {
    return (
        <div >

            <div className='grid grid-cols-2 gap-4'>
                <Skeleton active={true} loading={false}>
                    <InputBox
                        required
                        disabled={disabled}
                        label="Lead Status Name"
                        name="name"
                        required
                        inputPlaceholder="Enter Name"
                        max={100}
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

export default LeadStatusForm;
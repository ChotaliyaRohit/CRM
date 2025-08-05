// src/component/forms/masters/AttributeForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface AttributeFormProps {
    form: any;
    disabled: boolean;
}

const AttributeForm: React.FC<AttributeFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label='Attribute Name'
                        name='attributeName'
                        disabled={disabled}
                        inputPlaceholder='Enter Attribute Name'
                        required
                        rules={[{ required: true, message: 'Attribute Name is required!' }]}
                        max={100}
                    />
                    <InputBox
                        label='Attribute Value'
                        name='attributeValue'
                        disabled={disabled}
                        inputPlaceholder='Enter Attribute Value'
                        required
                        rules={[{ required: true, message: 'Attribute Value is required!' }]}
                        max={100}
                    />
                    <InputBox
                        label='Description'
                        name='description'
                        disabled={disabled}
                        inputPlaceholder='Enter Description'
                        rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        isTextArea
                        max={500}
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default AttributeForm;

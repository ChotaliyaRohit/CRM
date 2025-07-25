// src/component/forms/rollerType/RollerTypeDetailsForm.tsx
import React from 'react';
import { Form, Typography, Checkbox } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface RollerTypeDetailsFormProps {
    form: any; // Ant Design form instance
    disabled: boolean;

}

const RollerTypeDetailsForm: React.FC<RollerTypeDetailsFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Roller Type Details</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Roller_Type_Code" name="rollerTypeCode" inputPlaceholder="Auto-Generated" disabled />
                <InputBox label="Roller Type Name *" name="rollerTypeName" inputPlaceholder="Enter Roller Type Name" rules={[{ required: true, message: 'Roller Type Name is required!' }]} />
                {/* <TextArea label="Description" name="description" inputPlaceholder="Enter Description" rows={3} autoSize={{ minRows: 3, maxRows: 5 }} className="col-span-full" /> */}
                <Form.Item name="active" valuePropName="checked">
                    <Checkbox>Active</Checkbox>
                </Form.Item>
            </div>
        </div>
    );
};

export default RollerTypeDetailsForm;
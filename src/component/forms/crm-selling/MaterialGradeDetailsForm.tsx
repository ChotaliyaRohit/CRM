// src/component/forms/materialGrade/MaterialGradeDetailsForm.tsx
import React from 'react';
import { Form, Typography } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface MaterialGradeDetailsFormProps {
    form: any; // Ant Design form instance
    disabled?: boolean;
}

const MaterialGradeDetailsForm: React.FC<MaterialGradeDetailsFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Material Grade Details</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox disabled={disabled} label="Material Grade ID" name="materialGradeId" inputPlaceholder="Auto-Generated" disabled />
                <InputBox disabled={disabled} label="Material Grade Name *" name="materialGradeName" inputPlaceholder="Enter Material Grade Name" rules={[{ required: true, message: 'Material Grade Name is required!' }]} />
                {/* <TextArea label="Description" name="description" inputPlaceholder="Enter Description" rows={3} autoSize={{ minRows: 3, maxRows: 5 }} className="col-span-full" /> */}
            </div>
        </div>
    );
};

export default MaterialGradeDetailsForm;
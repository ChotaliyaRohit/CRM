// src/component/forms/materialGrade/MaterialGradeDetailsForm.tsx
import React from 'react';
import { Form, Typography } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant';

const { Title } = Typography;

interface MaterialGradeDetailsFormProps {
    form: any; // Ant Design form instance
    disabled?: boolean;
}

const MaterialGradeDetailsForm: React.FC<MaterialGradeDetailsFormProps> = ({ form, disabled }) => {
    return (
        <div >
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox disabled={disabled} label="Material Grade Type" name="materialGradeType" selectOptions={commonOptions} />
                {/* <InputBox disabled={disabled} label="Material Grade type" name="materialGradeId" inputPlaceholder="Auto-Generated" /> */}
                <InputBox disabled={disabled} label="Material Grade Name " name="materialGradeName" inputPlaceholder="Enter Material Grade Name" rules={[{ required: true, message: 'Material Grade Name is required!' }]} />
                {/* <TextArea label="Description" name="description" inputPlaceholder="Enter Description" rows={3} autoSize={{ minRows: 3, maxRows: 5 }} className="col-span-full" /> */}
            </div>
        </div>
    );
};

export default MaterialGradeDetailsForm;
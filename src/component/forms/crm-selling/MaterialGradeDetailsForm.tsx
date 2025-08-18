import React from 'react';
import { Typography } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';

const { Title } = Typography;

interface MaterialGradeDetailsFormProps {
    form: any; // Ant Design form instance
    disabled?: boolean;
    selectOptions?: any[]; // Options for the select box
}

const MaterialGradeDetailsForm: React.FC<MaterialGradeDetailsFormProps> = ({ form, disabled, selectOptions }) => {
    return (
        <div >
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox
                    selectPlaceholder="Select Material Type"
                    keyField='materialId' // Use materialId as the value
                    valueField='materialType' // Use materialType for display
                    required
                    disabled={disabled}
                    label="Material Grade Type"
                    name="materialTypeId" // Changed to materialTypeId to match the required output format
                    selectOptions={selectOptions}
                />
                <InputBox
                    disabled={disabled}
                    label="Material Grade Name "
                    name="materialGradeName"
                    inputPlaceholder="Enter Material Grade Name"
                    required
                />
            </div>
        </div>
    );
};

export default MaterialGradeDetailsForm;

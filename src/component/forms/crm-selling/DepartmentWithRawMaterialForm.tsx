// src/component/forms/masters/DepartmentWithRawMaterialForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import { FormInstance } from 'antd/es/form';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant';

const { Title } = Typography;

// Define a type for the options that will be passed to the SelectBox
interface OptionType {
    value: string;
    label: string;
}

interface DepartmentWithRawMaterialFormProps {
    form: FormInstance;
    disabled: boolean;
    // An object containing arrays of options for each dropdown
    // options: {
    //     departments: OptionType[];
    //     processes: OptionType[];
    //     rawMaterials: OptionType[];
    //     grades: OptionType[];
    //     frequencies: OptionType[];
    //     uoms: OptionType[];
    // };
}

const DepartmentWithRawMaterialForm: React.FC<DepartmentWithRawMaterialFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <Form form={form} layout="vertical">
                <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                    {/* Department Dropdown */}
                    <SelectBox
                        required
                        keyField={'key'}
                        valueField={'value'}
                        disabled={disabled}
                        label="Department"
                        name="department"
                        selectPlaceholder="Select Department"
                        selectOptions={commonOptions}
                    />

                    {/* Process Dropdown */}
                    <SelectBox
                        keyField={'key'}
                        valueField={'value'}
                        disabled={disabled}
                        label="Process"
                        name="process"
                        selectPlaceholder="Select Process"
                        selectOptions={commonOptions}
                    />

                    {/* Raw Material Dropdown */}
                    <SelectBox
                        keyField={'key'}
                        valueField={'value'}
                        disabled={disabled}
                        label="Raw Material"
                        name="rawMaterial"
                        selectPlaceholder="Select Raw Material"
                        selectOptions={commonOptions}
                    />

                    {/* Grade Dropdown */}
                    <SelectBox
                        keyField={'key'}
                        valueField={'value'}
                        disabled={disabled}
                        label="Grade"
                        name="grade"
                        selectPlaceholder="Select Grade"
                        selectOptions={commonOptions}
                    />

                    {/* Frequency Dropdown */}
                    <SelectBox
                        keyField={'key'}
                        valueField={'value'}
                        disabled={disabled}
                        label="Frequency"
                        name="frequency"
                        selectPlaceholder="Select Frequency"
                        selectOptions={commonOptions}
                    />

                    {/* UOM (Unit of Measurement) Dropdown */}
                    <SelectBox
                        keyField={'key'}
                        valueField={'value'}
                        disabled={disabled}
                        label="UOM"
                        name="uom"
                        selectPlaceholder="Select UOM"
                        selectOptions={commonOptions}
                    />
                </div>
            </Form>
        </div>
    );
};

export default DepartmentWithRawMaterialForm;

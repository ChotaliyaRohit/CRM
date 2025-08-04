// src/component/forms/masters/DepartmentForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';

const { Title } = Typography;

interface DepartmentFormProps {
    form: any;
    disabled: boolean;
}

const DepartmentForm: React.FC<DepartmentFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        disabled={true} // Based on the screenshot, this is auto-generated
                        label="Department Code"
                        name="departmentCode"
                        inputPlaceholder="Auto Generated - GRD-03"
                        required={false}
                    />
                    <SelectBox
                        disabled={disabled}
                        label="Unit Name"
                        name="unitName"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required
                        selectOptions={[{ value: 'Unit A', label: 'Unit A' }, { value: 'Unit B', label: 'Unit B' }]}
                        selectPlaceholder="Select Unit"
                        rules={[{ required: true, message: 'Unit Name is required!' }]}
                    />
                    <InputBox
                        label='Department Name'
                        name='departmentName'
                        disabled={disabled}
                        inputPlaceholder='Enter Department Name'
                        required
                        rules={[{ required: true, message: 'Department Name is required!' }]}
                        max={100}
                    />
                    <SelectBox
                        disabled={disabled}
                        label="HOD/Supervisor"
                        name="departmentHOD"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required
                        selectOptions={[{ value: 'user1', label: 'User 1' }, { value: 'user2', label: 'User 2' }]}
                        selectPlaceholder="Select User"
                        rules={[{ required: true, message: 'HOD/Supervisor is required!' }]}
                    />
                    <SelectBox
                        disabled={disabled}
                        label="Department Checker"
                        name="departmentChecker"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required
                        selectOptions={[{ value: 'user3', label: 'User 3' }, { value: 'user4', label: 'User 4' }]}
                        selectPlaceholder="Select User"
                        rules={[{ required: true, message: 'Department Checker is required!' }]}
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default DepartmentForm;


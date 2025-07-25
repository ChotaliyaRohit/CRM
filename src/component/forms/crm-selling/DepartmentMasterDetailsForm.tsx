// src/component/forms/departmentMaster/DepartmentMasterDetailsForm.tsx
import React from 'react';
import { Form, Typography } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming options for HOD/Supervisor, Checker, Locations, Shifts

const { Title } = Typography;

interface DepartmentMasterDetailsFormProps {
    form: any; // Ant Design form instance
}

const DepartmentMasterDetailsForm: React.FC<DepartmentMasterDetailsFormProps> = ({ form }) => {
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Department Details</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Department Code" name="departmentCode" inputPlaceholder="Auto-Generated" disabled />
                <InputBox label="Department Name *" name="departmentName" inputPlaceholder="Enter Department Name" rules={[{ required: true, message: 'Department Name is required!' }]} />
                <SelectBox keyField='value' valueField='value' label="HOD/Supervisor" name="hodSupervisor" selectOptions={commonOptions.filter(opt => ['User A', 'User B', 'User C'].includes(opt.label))} selectPlaceholder="Select User" />
                <SelectBox keyField='value' valueField='value' label="Department Checker" name="departmentChecker" selectOptions={commonOptions.filter(opt => ['Checker X', 'Checker Y', 'Checker Z'].includes(opt.label))} selectPlaceholder="Select User" />
                <InputBox label="Locations" name="locations" inputPlaceholder="Enter Location" />
                <SelectBox keyField='value' valueField='value' label="Shifts" name="shifts" selectOptions={commonOptions.filter(opt => ['Morning', 'Evening', 'Night'].includes(opt.label))} selectPlaceholder="Select Shift" />
            </div>
        </div>
    );
};

export default DepartmentMasterDetailsForm;
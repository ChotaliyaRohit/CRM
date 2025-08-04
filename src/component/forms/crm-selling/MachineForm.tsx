
// src/component/forms/masters/MachineForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { Switch } from 'antd/es';

const { Title } = Typography;

interface MachineFormProps {
    form: any;
    disabled: boolean;
}

const MachineForm: React.FC<MachineFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        disabled={true} // Auto-generated
                        label="Machine ID"
                        name="id"
                        inputPlaceholder="Auto Generated"
                        required={false}
                    />
                    <InputBox
                        label='Machine Name'
                        name='machineName'
                        disabled={disabled}
                        inputPlaceholder='Enter Machine Name'
                        required
                        rules={[{ required: true, message: 'Machine Name is required!' }]}
                        max={100}
                    />
                    <SelectBox
                        disabled={disabled}
                        label="Department"
                        name="department"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required
                        selectOptions={[{ value: 'Grinding', label: 'Grinding' }, { value: 'Heat Treatment', label: 'Heat Treatment' }]}
                        selectPlaceholder="Select Department"
                        rules={[{ required: true, message: 'Department is required!' }]}
                    />
                    <SelectBox
                        disabled={disabled}
                        label="Work Station"
                        name="workStation"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required
                        selectOptions={[{ value: 'GRD-1', label: 'GRD-1' }, { value: 'HTR-01', label: 'HTR-01' }]}
                        selectPlaceholder="Select Work Station"
                        rules={[{ required: true, message: 'Work Station is required!' }]}
                    />
                    <SelectBox
                        disabled={disabled}
                        label="Machine Type"
                        name="machineType"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required
                        selectOptions={[{ value: 'Rough Grinder', label: 'Rough Grinder' }, { value: 'Heading', label: 'Heading' }]}
                        selectPlaceholder="Select Machine Type"
                        rules={[{ required: true, message: 'Machine Type is required!' }]}
                    />
                    <InputBox
                        label='Capacity (per hour)'
                        name='capacity'
                        disabled={disabled}
                        inputPlaceholder='Enter Capacity'
                        required
                        rules={[{ required: true, message: 'Capacity is required!' }]}
                        max={100}
                    />
                    <Form.Item name="status" label="Status" valuePropName="checked" className="col-span-1">
                        <Switch disabled={disabled} />
                    </Form.Item>
                </Skeleton>
            </div>
        </div>
    );
};

export default MachineForm;

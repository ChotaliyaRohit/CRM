import React, { useEffect, useState } from 'react';
import { Form, Typography, Skeleton, Switch, Button } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import CommonTableComponent from "@/component/commons/tableComponent/CommonTableComponent";
import { DUMMY_PARAMETERS_DATA } from '@/dummyData';
import { ParameterColumns } from '@/component/columns/crm-selling/MachineAddParameterColumns';

const { Title } = Typography;

interface MachineFormProps {
  form: any;
  disabled: boolean;
}
interface ParameterDataType {
  key: string;
  no: number;
  parameter: string;
  uom: string;
}
const MachineForm: React.FC<MachineFormProps> = ({ form, disabled }) => {
  // Moved useEffect here, before the return statement.
  // This hook ensures that a default row is added when the component first loads,
  // but only if the form is not disabled and the 'parameters' list is empty.
    const [processes, setProcesses] = useState<ParameterDataType[]>(DUMMY_PARAMETERS_DATA);
  
  useEffect(() => {
    const parameters = form.getFieldValue('parameters');
    if (!parameters || parameters.length === 0 && !disabled) {
      form.setFieldsValue({
        parameters: [{
          no: 1, // Set an initial value for 'No.'
          parameter: undefined,
          uom: undefined,
        }],
      });
    }
  }, [form, disabled]);

  return (
    <div className="p-4">
      {/* Machine Details Section */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        <Skeleton active={true} loading={false}>
          {/* Left Column */}
          <InputBox
            disabled={true} // Auto-Generated
            label="Machine ID"
            name="machineId"
            inputPlaceholder="Auto Generated"
          />
          <SelectBox
            disabled={disabled}
            label="Main Category"
            name="mainCategory"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'Machining', label: 'Machining' },
              { value: 'Heat Treatment', label: 'Heat Treatment' },
            ]}
            selectPlaceholder="Select Main Category"
            required
            rules={[{ required: true, message: 'Main Category is required!' }]}
          />
          <SelectBox
            disabled={disabled}
            label="Department"
            name="department"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'Heading', label: 'Heading' },
            ]}
            selectPlaceholder="Select Department"
            required
            rules={[{ required: true, message: 'Department is required!' }]}
          />
        </Skeleton>
        <Skeleton active={true} loading={false}>
          {/* Right Column */}
          <InputBox
            disabled={disabled}
            label="Machine Name"
            name="machineName"
            inputPlaceholder="Machine Name"
            required
            rules={[{ required: true, message: 'Machine Name is required!' }]}
          />
          <SelectBox
            disabled={disabled}
            label="Sub Category"
            name="subCategory"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'CNC Turning', label: 'CNC Turning' },
              { value: 'Induction Hardening', label: 'Induction Hardening' },
            ]}
            selectPlaceholder="Select Sub Category"
            required
            rules={[{ required: true, message: 'Sub Category is required!' }]}
          />
          <SelectBox
            disabled={disabled}
            label="Process"
            name="process"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'Heading', label: 'Heading' },
            ]}
            selectPlaceholder="Select Process"
            required
            rules={[{ required: true, message: 'Process is required!' }]}
          />
          <Form.Item name="status" label="Status" valuePropName="checked" required>
            <Switch disabled={disabled} />
          </Form.Item>
        </Skeleton>
      </div>

      {/* Add Parameters Section */}
      <Title level={4} className="mt-8">Add Parameters</Title>
   
         <CommonTableComponent
        columns={ParameterColumns()}
        data={processes}
        allowInlineEdit={false}
        onSaveInlineEdit={() => Promise.resolve()}
        allowRowSelect={true}
        onRowSelect={() => {}}
        selectedRowKeys={[]}
        className={"table-layout-auto "}
      />
    </div>
  );
};

export default MachineForm;

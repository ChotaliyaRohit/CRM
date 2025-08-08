import React from 'react';
import { Form, Typography, Skeleton, Switch } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';

const { Title } = Typography;

interface ParameterFormProps {
  form: any;
  disabled: boolean;
}

const ParameterForm: React.FC<ParameterFormProps> = ({ form, disabled }) => {
  return (
    <div className="p-4">
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        <Skeleton active={true} loading={false}>
          {/* Left Column */}
          <InputBox
            disabled={disabled}
            label="Parameter Name"
            name="parameterName"
            inputPlaceholder="Parameter Name"
            required
            rules={[{ required: true, message: 'Parameter Name is required!' }]}
          />
          <SelectBox
            disabled={disabled}
            label="Instrument"
            name="instrument"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'Instrument 1', label: 'Instrument 1' },
              { value: 'Instrument 2', label: 'Instrument 2' },
              { value: 'Instrument 3', label: 'Instrument 3' },
            ]}
            selectPlaceholder="Select Instrument"
            required
            rules={[{ required: true, message: 'Instrument is required!' }]}
          />
        </Skeleton>
        <Skeleton active={true} loading={false}>
          {/* Right Column */}
          <InputBox
            disabled={disabled}
            label="Description"
            name="description"
            isTextArea
            rows={2}
            autoSize={{ minRows: 2, maxRows: 4 }}
            inputPlaceholder="Description"
            required
            rules={[{ required: true, message: 'Description is required!' }]}
          />
          <Form.Item name="status" label="Status" valuePropName="checked" required>
            <Switch disabled={disabled} />
          </Form.Item>
        </Skeleton>
      </div>
    </div>
  );
};

export default ParameterForm;

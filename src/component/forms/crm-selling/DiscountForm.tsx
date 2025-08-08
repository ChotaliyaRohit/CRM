import React from 'react';
import { Form, Typography, Skeleton, Checkbox } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonDatePicker from '@/component/commons/commondatepicker/datepicker';

const { Title } = Typography;

interface NewDiscountFormProps {
  form: any;
  disabled: boolean;
}

const NewDiscountForm: React.FC<NewDiscountFormProps> = ({ form, disabled }) => {
  return (
    <div className="p-4">
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        <Skeleton active={true} loading={false}>
          {/* Left Column */}
          <InputBox
            disabled={true} // Auto-Generated
            label="Discount ID"
            name="discountId"
            inputPlaceholder="Auto Generated"
          />
          <InputBox
            disabled={disabled}
            label="Name *"
            name="name"
            inputPlaceholder="Name"
            required
            rules={[{ required: true, message: 'Name is required!' }]}
          />
          <InputBox
            disabled={disabled}
            label="Discount in Percentage(%)"
            name="discountInPercentage"
            inputPlaceholder="Discount in Percentage(%)"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
          <CommonDatePicker
            disabled={disabled}
            label="Effective Start Date"
            name="effectiveStartDate"
            placeholder="Effective Start Date"
          />
          <InputBox
            disabled={disabled}
            label="Discount Description"
            name="discountDescription"
            isTextArea
            rows={2}
            autoSize={{ minRows: 2, maxRows: 4 }}
            inputPlaceholder="Discount Description"
          />
          <Form.Item name="autoApplyToAllItems" valuePropName="checked">
            <Checkbox disabled={disabled}>Auto Apply to all Items</Checkbox>
          </Form.Item>
        </Skeleton>
        <Skeleton active={true} loading={false}>
          {/* Right Column */}
          <SelectBox
            disabled={disabled}
            label="Discount Type"
            name="discountType"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'Percentage', label: 'Percentage' },
              { value: 'Fixed Amount', label: 'Fixed Amount' },
            ]}
            selectPlaceholder="Select Discount Type"
            required
            rules={[{ required: true, message: 'Discount Type is required!' }]}
          />
          <InputBox
            disabled={disabled}
            label="Discount in Fixed Amount"
            name="discountInFixedAmount"
            inputPlaceholder="Discount in Fixed Amount"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
          <CommonDatePicker
            disabled={disabled}
            label="Effective End Date"
            name="effectiveEndDate"
            placeholder="Effective End Date"
          />
        </Skeleton>
      </div>
    </div>
  );
};

export default NewDiscountForm;

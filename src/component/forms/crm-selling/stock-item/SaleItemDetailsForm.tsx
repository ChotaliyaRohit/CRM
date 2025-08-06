import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';

const { Title } = Typography;

interface SaleItemFormFormProps {
  form: any;
  disabled: boolean;
}

const SaleItemDetailsForm: React.FC<SaleItemFormFormProps> = ({ form, disabled }) => {
  return (
    <div className="p-4">
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        <Skeleton active={true} loading={false}>
          {/* Manufacturer Price */}
          <SelectBox
            disabled={disabled}
            label="Manufacturer Currency"
            name="manufacturerCurrency"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'USD', label: 'USD' },
              { value: 'EUR', label: 'EUR' },
              { value: 'INR', label: 'INR' },
              // Add more currencies as needed
            ]}
            selectPlaceholder="Select Currency"
          />
          <InputBox
            disabled={disabled}
            label="Manufacturer Price"
            name="manufacturerPrice"
            inputPlaceholder="Price"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/, // Allows numbers and one decimal point
                message: 'Only numeric characters are allowed',
              },
            ]}
          />

          {/* Retail Price */}
          <SelectBox
            disabled={disabled}
            label="Retail Currency"
            name="retailCurrency"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'USD', label: 'USD' },
              { value: 'EUR', label: 'EUR' },
              { value: 'INR', label: 'INR' },
              // Add more currencies as needed
            ]}
            selectPlaceholder="Select Currency"
          />
          <InputBox
            disabled={disabled}
            label="Retail Price"
            name="retailPrice"
            inputPlaceholder="Price"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/, // Allows numbers and one decimal point
                message: 'Only numeric characters are allowed',
              },
            ]}
          />

          {/* Wholesale Price */}
          <SelectBox
            disabled={disabled}
            label="Wholesale Currency"
            name="wholesaleCurrency"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'USD', label: 'USD' },
              { value: 'EUR', label: 'EUR' },
              { value: 'INR', label: 'INR' },
              // Add more currencies as needed
            ]}
            selectPlaceholder="Select Currency"
          />
          <InputBox
            disabled={disabled}
            label="Wholesale Price"
            name="wholesalePrice"
            inputPlaceholder="Price"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/, // Allows numbers and one decimal point
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
        </Skeleton>
      </div>
    </div>
  );
};

export default SaleItemDetailsForm;

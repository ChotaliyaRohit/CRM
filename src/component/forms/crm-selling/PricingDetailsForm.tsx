import React from 'react';
import { Form, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import Datepicker from '@/component/commons/commondatepicker/datepicker';

// Dummy options (replace with actual options from your API or constants)
const PRODUCT_OPTIONS = [
    { label: 'Product A', value: 'prod-a' },
    { label: 'Product B', value: 'prod-b' },
];
const BASE_PRICE_OPTIONS = [
    { label: 'Base A', value: 'base-a' },
    { label: 'Base B', value: 'base-b' },
];

const PricingForm: React.FC<any> = ({ form, disabled }: any) => {
    return (
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        <Skeleton active={true} loading={false}>
          {/* Left Column */}
          <InputBox
            disabled={true} // Auto-Increment
            label="Pricing ID *"
            name="pricingId"
            inputPlaceholder="Auto-Increment"
            required
          />
          <InputBox
            disabled={disabled}
            label="Base Price"
            name="basePrice"
            inputPlaceholder="Base Price"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
          <InputBox
            disabled={disabled}
            label="Flat Amount"
            name="flatAmount"
            inputPlaceholder="Flat Amount"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
          <InputBox
            disabled={true} // Auto Calculated
            label="Selling Price/Goods to be Sold Price"
            name="sellingPrice"
            inputPlaceholder="Auto Calculated"
          />
        </Skeleton>
        <Skeleton active={true} loading={false}>
          {/* Right Column */}
          <SelectBox
            disabled={disabled}
            label="Select Rork C" // Based on visual, assuming this label
            name="workCode"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'WorkCode1', label: 'WorkCode1' },
              { value: 'WorkCode2', label: 'WorkCode2' },
            ]}
            selectPlaceholder=""
            required
            rules={[{ required: true, message: 'Work Code is required!' }]}
          />
          <SelectBox
            disabled={disabled}
            label="Pricing Tier"
            name="pricingTier"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'Tier1', label: 'Tier1' },
              { value: 'Tier2', label: 'Tier2' },
            ]}
            selectPlaceholder=""
            required
            rules={[{ required: true, message: 'Pricing Tier is required!' }]}
          />
          <SelectBox
            disabled={disabled}
            label="Currency"
            name="currency"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'USD', label: 'USD' },
              { value: 'EUR', label: 'EUR' },
              { value: 'INR', label: 'INR' },
            ]}
            selectPlaceholder=""
            required
            rules={[{ required: true, message: 'Currency is required!' }]}
          />
        </Skeleton>
      </div>
    );
};

export default PricingForm;

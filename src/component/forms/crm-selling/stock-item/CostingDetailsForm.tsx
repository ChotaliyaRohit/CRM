import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface CostingFormProps {
  form: any;
  disabled: boolean;
}

const CostingForm: React.FC<CostingFormProps> = ({ form, disabled }) => {
  return (
    <div className="p-4">
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        <Skeleton active={true} loading={false}>
          {/* Left Column */}
          <InputBox
            disabled={disabled}
            label="Raw Material Cost"
            name="rawMaterialCost"
            inputPlaceholder="Raw Material Cost"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
          <InputBox
            disabled={disabled}
            label="Inspection cost"
            name="inspectionCost"
            inputPlaceholder="Inspection cost"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
          <InputBox
            disabled={disabled}
            label="Overhead allocation"
            name="overheadAllocation"
            inputPlaceholder="Overhead allocation"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
          <InputBox
            disabled={disabled}
            label="Currency exchange buffer"
            name="currencyExchangeBuffer"
            inputPlaceholder="Currency exchange buffer"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
          <InputBox
            disabled={disabled}
            label="Consumable Cost"
            name="consumableCost"
            inputPlaceholder="Consumable Cost"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
        </Skeleton>
        <Skeleton active={true} loading={false}>
          {/* Right Column */}
          <InputBox
            disabled={disabled}
            label="Manufacturing Cost"
            name="manufacturingCost"
            inputPlaceholder="Manufacturing Cost"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
          <InputBox
            disabled={disabled}
            label="Packaging & logistic cost"
            name="packagingLogisticCost"
            inputPlaceholder="Packaging & logistic cost"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
          <InputBox
            disabled={disabled}
            label="Profit margin"
            name="profitMargin"
            inputPlaceholder="Profit margin"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
          <InputBox
            disabled={disabled}
            label="Asset Utilization Cost"
            name="assetUtilizationCost"
            inputPlaceholder="Asset Utilization Cost"
            rules={[
              {
                pattern: /^[0-9]*\.?[0-9]*$/,
                message: 'Only numeric characters are allowed',
              },
            ]}
          />
          <InputBox
            disabled={true} // Assuming this is auto-calculated based on the other fields
            label="Selling Cost / Cost of Goods Sold"
            name="sellingCost"
            inputPlaceholder="Selling Cost / Cost of Goods Sold"
          />
        </Skeleton>
      </div>
    </div>
  );
};

export default CostingForm;

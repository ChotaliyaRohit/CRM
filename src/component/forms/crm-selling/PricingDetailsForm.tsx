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
                <InputBox
                    disabled={true}
                    label="Pricing ID"
                    name="pricingId"
                    inputPlaceholder="Auto-Increment"
                />
                <SelectBox
                    disabled={disabled}
                    label="Product/Catalog Item"
                    name="productCatalogItem"
                    keyField="value"
                    valueField="label"
                    selectOptions={PRODUCT_OPTIONS}
                    selectPlaceholder="Select Item"
                />
                <InputBox
                    disabled={true}
                    label="Product Category"
                    name="productCategory"
                    inputPlaceholder="Auto-Fetched"
                />
                <SelectBox
                    disabled={disabled}
                    label="Base Price"
                    name="basePrice"
                    keyField="value"
                    valueField="label"
                    selectOptions={BASE_PRICE_OPTIONS}
                    selectPlaceholder="Select Base Price"
                />
                <InputBox
                    disabled={disabled}
                    label="Retail Price"
                    name="retailPrice"
                    inputPlaceholder="Retail Price"
                    validateAsNumber={true}
                    AllowFloatValue={true}
                />
                <InputBox
                    disabled={disabled}
                    label="Wholesale Price"
                    name="wholesalePrice"
                    inputPlaceholder="Wholesale Price"
                    validateAsNumber={true}
                    AllowFloatValue={true}
                />
                <InputBox
                    disabled={disabled}
                    label="Bulk Price"
                    name="bulkPrice"
                    inputPlaceholder="Bulk Price"
                    validateAsNumber={true}
                    AllowFloatValue={true}
                />
                <InputBox
                    disabled={disabled}
                    label="Special Price"
                    name="specialPrice"
                    inputPlaceholder="Special Price"
                    validateAsNumber={true}
                    AllowFloatValue={true}
                />
                <InputBox
                    disabled={disabled}
                    label="Discount (%)"
                    name="discount"
                    inputPlaceholder="Discount"
                    validateAsNumber={true}
                    AllowFloatValue={true}
                />
                <InputBox
                    disabled={disabled}
                    label="Minimum Order Quantity (MOQ)"
                    name="moq"
                    inputPlaceholder="MOQ"
                    validateAsNumber={true}
                    AllowFloatValue={false}
                />
                {/* <InputBox
                    disabled={disabled}
                    label="Effective From"
                    name="effectiveFrom"
                    inputPlaceholder="Select Start Date"
                    type="date"
                />
              */}
                <Datepicker
                    disabled={disabled}
                    label="Effective From"
                    name="effectiveFrom"
                    placeholder="Select Start Date"
                />
                <Datepicker
                    disabled={disabled}
                    label="Effective To"
                    name="effectiveTo"
                    placeholder="Select End Date"
                />
                <InputBox
                    disabled={disabled}
                    label="Notes / Remarks"
                    name="notes"
                    inputPlaceholder="Notes / Remarks"
                    max={250}
                    validateAsString={true}
                />
            </Skeleton>
        </div>
    );
};

export default PricingForm;

// src/component/forms/masters/SalesOrdersForm.tsx
import React from 'react';
import { Form, Typography, Skeleton, Switch } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { currencyOptions } from '@/utils/constant';

const { Title } = Typography;

interface SalesOrdersFormProps {
    form: any;
    disabled: boolean;
}

const SalesOrdersForm: React.FC<SalesOrdersFormProps> = ({ form, disabled }) => {
    return (
        <div>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <SelectBox
                        disabled={disabled}
                        label="Item Code"
                        name="itemCode"
                        keyField="value"
                        valueField="label"
                        selectOptions={[]}
                        selectPlaceholder="Select Item Code"
                    />
                    <InputBox
                        label="Quotation Reference No."
                        name="quotationReferenceNo"
                        disabled={disabled}
                        inputPlaceholder="Enter Quotation Reference No."
                        required
                        max={100}
                    />
                    <InputBox
                        label="Customer Name"
                        name="customerName"
                        disabled={disabled}
                        inputPlaceholder="Enter Customer Name"
                        required
                        max={100}
                    />
                    <InputBox
                        label="Total Required Quantity"
                        name="totalQtyRequired"
                        disabled={disabled}
                        inputPlaceholder="Enter Total Required Quantity"
                        required
                        max={100}
                    />
                    <InputBox
                        label="Delivery Date"
                        name="deliveryDate"
                        disabled={disabled}
                        inputPlaceholder="Enter Delivery Date"
                        required
                        max={100}
                    />
                    <SelectBox
                        disabled={disabled}
                        label="Currency"
                        name="currency"
                        keyField="value"
                        valueField="label"
                        selectOptions={currencyOptions}
                        selectPlaceholder="Select Currency"
                    />
                    <SelectBox
                        disabled={disabled}
                        label="Payment Terms"
                        name="paymentTerms"
                        keyField="value"
                        valueField="label"
                        selectOptions={[]}
                        selectPlaceholder="Select Payment Terms"
                    />
                    <InputBox
                        label="Special Instructions"
                        name="specialInstructions"
                        disabled={disabled}
                        inputPlaceholder="Enter Special Instructions"
                        max={100}
                    />
                    <SelectBox
                        disabled={disabled}
                        label="UOM"
                        name="uom"
                        keyField="value"
                        valueField="label"
                        selectOptions={[]}
                        selectPlaceholder="Select UOM"
                    />
                    {/* Status - Switch */}
                    <Form.Item name="status" label="Status" valuePropName="checked" className="col-span-1">
                        <Switch disabled={disabled} />
                    </Form.Item>
                </Skeleton>
            </div>
        </div>
    );
};

export default SalesOrdersForm;

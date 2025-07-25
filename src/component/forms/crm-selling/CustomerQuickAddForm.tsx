import React from 'react';
import { Typography, Checkbox } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { MOBILE_NUMBER_MAX_LENGTH, MOBILE_NUMBER_MIN_LENGTH, ruleForNumber } from '@/utils/constant';

const { Title, Text } = Typography;

const customerTypeOptions = [
    { label: 'Company', value: 'Company' },
    { label: 'Individual', value: 'Individual' }
];

const gstCategoryOptions = [
    { label: 'Unregistered', value: 'Unregistered' },
    { label: 'Regular', value: 'Regular' },
    { label: 'Composition', value: 'Composition' }
];

const countryOptions = [
    { label: 'India', value: 'India' },
    { label: 'United States', value: 'US' }
];

const CustomerQuickAddForm = () => {
    return (
        <div >
            {/* <Title level={4}>New Customer</Title> */}

            <InputBox
                label="GSTIN/UIN"
                name="gstin"
                inputPlaceholder="Enter GSTIN"
                max={15}
            />
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 mt-4">
                <InputBox
                    required
                    label="Customer Name"
                    name="customerName"
                    inputPlaceholder="Enter name"
                    max={100}
                />

                <SelectBox
                    required
                    label="Customer Type"
                    name="customerType"
                    selectOptions={customerTypeOptions}
                    keyField="value"
                    valueField="label"
                    selectPlaceholder="Select customer type"
                />

                <SelectBox
                    required
                    label="GST Category"
                    name="gstCategory"
                    selectOptions={gstCategoryOptions}
                    keyField="value"
                    valueField="label"
                    selectPlaceholder="Select GST category"
                />
            </div>

            <Title level={5} className="mt-6">Primary Contact Details</Title>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <InputBox
                    label="Email ID"
                    name="email"
                    isEmail
                    inputPlaceholder="Enter email"
                    max={100}
                />
                <InputBox
                    label="Mobile Number"
                    name="mobile"
                    inputPlaceholder="Enter mobile number"
                    validateAsNumber={false}
                    validateAsString={false}
                    max={MOBILE_NUMBER_MAX_LENGTH}
                    rules={ruleForNumber}
                    min={MOBILE_NUMBER_MIN_LENGTH}
                />
            </div>

            <Title level={5} className="mt-6">Primary Address Details</Title>

            <div className="flex gap-6 my-4 mb-4">
                <Checkbox name="preferredBilling">Preferred Billing Address</Checkbox>
                <Checkbox name="preferredShipping">Preferred Shipping Address</Checkbox>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <InputBox
                    label="Postal Code"
                    name="postalCode"
                    inputPlaceholder="Enter postal code"
                    max={10}
                />
                <InputBox
                    label="City/Town"
                    name="city"
                    inputPlaceholder="Enter city"
                    max={50}
                />
                <InputBox
                    label="Address Line 1"
                    name="addressLine1"
                    inputPlaceholder="Enter address line 1"
                    max={100}
                />
                <InputBox
                    label="State/Province"
                    name="state"
                    inputPlaceholder="Enter state"
                    max={50}
                />
                <InputBox
                    label="Address Line 2"
                    name="addressLine2"
                    inputPlaceholder="Enter address line 2"
                    max={100}
                />
                <SelectBox
                    label="Country"
                    name="country"
                    selectOptions={countryOptions}
                    keyField="value"
                    valueField="label"
                    selectPlaceholder="Select country"
                />
            </div>


        </div>
    );
};

export default CustomerQuickAddForm;

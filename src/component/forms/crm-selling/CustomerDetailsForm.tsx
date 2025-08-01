// src/component/forms/customer/CustomerDetailsBasicForm.tsx
import React from 'react';
import { Form, Typography } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant';

const { Title } = Typography;

interface CustomerDetailsFormProps {
    form: any; // Ant Design form instance
    disabled: boolean
}

const CustomerDetailsForm: React.FC<CustomerDetailsFormProps> = ({ form, disabled }) => {
    // No need to watch 'isInternalCustomer' as it's not in the image.

    return (
        <div className="p-4">
            {/* The image does not show "Customer Details" title within the form,
                but the breadcrumb "Customer > New Customer" implies it's a new customer form.
                I will omit the explicit "Customer Details" Title inside the form body
                as it's not present in the image's main form area.
            */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-4"> {/* Adjusted to 2 columns as per image */}
                <InputBox
                    disabled={disabled}
                    label="Customer Name"
                    name="customerName"
                    inputPlaceholder="Enter Customer Name"
                    rules={[{ required: true, message: 'Customer Name is required!' }]}
                    max={250}
                />
                <InputBox
                    disabled={disabled}
                    label="GST"
                    name="gst"
                    inputPlaceholder="GST"
                // Add rules if GST is required or has a specific format
                />
                <InputBox
                    disabled={disabled}
                    label="Address"
                    name="address"
                    inputPlaceholder="Address"
                // Add rules if Address is required
                />
                <InputBox
                    disabled={disabled}
                    label="Contact Person"
                    name="contactPerson"
                    inputPlaceholder="Contact Person"
                // Add rules if Contact Person is required
                />
                <InputBox
                    disabled={disabled}
                    label="Email ID"
                    name="emailId"
                    inputPlaceholder="Email ID"
                    rules={[{ type: 'email', message: 'Please enter a valid Email ID!' }]}
                />
                <InputBox
                    disabled={disabled}
                    label="Phone Number"
                    name="phoneNumber"
                    inputPlaceholder="Phone Number"
                // Add rules if Phone Number is required or has a specific format
                />
                <SelectBox
                    disabled={disabled}
                    keyField="value"
                    valueField="label"
                    label="Customer Type"
                    name="customerType"
                    selectOptions={commonOptions.filter(opt => ['Company', 'Individual'].includes(opt.label))}
                    selectPlaceholder="Select Type"
                />
                {/* Placeholder to maintain grid alignment if needed, or remove if not necessary */}
                <div></div>
            </div>
        </div>
    );
};

export default CustomerDetailsForm;
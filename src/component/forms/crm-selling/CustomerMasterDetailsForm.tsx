// src/component/forms/customerMaster/CustomerMasterDetailsForm.tsx
import React from 'react';
import { Form, Typography, Select } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming options for customer type, state, country

const { Title } = Typography;

interface CustomerMasterDetailsFormProps {
    form: any; // Ant Design form instance
}

const CustomerMasterDetailsForm: React.FC<CustomerMasterDetailsFormProps> = ({ form }) => {
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Customer Details</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Customer Name *" name="customerName" inputPlaceholder="Enter Customer Name" rules={[{ required: true, message: 'Customer Name is required!' }]} />
                <InputBox label="GSTIN/Tax ID" name="gstinTaxId" inputPlaceholder="Enter GSTIN/Tax ID" />
                <InputBox isTextArea label="Address" name="address" inputPlaceholder="Enter Address" rows={3} autoSize={{ minRows: 3, maxRows: 5 }} className="col-span-full" />
                <InputBox label="City" name="city" inputPlaceholder="Enter City" />
                <SelectBox keyField='value' valueField='value' label="State" name="state" selectOptions={commonOptions.filter(opt => ['Gujarat', 'Maharashtra', 'Delhi'].includes(opt.label))} selectPlaceholder="Select State" />
                <SelectBox keyField='value' valueField='value' label="Country" name="country" selectOptions={commonOptions.filter(opt => ['India', 'USA', 'Canada'].includes(opt.label))} selectPlaceholder="Select Country" />
                <InputBox label="Email ID" name="emailId" inputPlaceholder="Enter Email ID" rules={[{ type: 'email', message: 'Invalid email format!' }]} />
                <InputBox label="Contact Number" name="contactNumber" inputPlaceholder="Enter Contact Number" />
                <SelectBox keyField='value' valueField='value' label="Customer Type" name="customerType" selectOptions={commonOptions.filter(opt => ['Domestic', 'OEM', 'Export'].includes(opt.label))} selectPlaceholder="Select Customer Type" />
                <InputBox label="Color Code" name="colorCode" inputPlaceholder="Enter Color Code (e.g., #RRGGBB or color name)" />
            </div>
        </div>
    );
};

export default CustomerMasterDetailsForm;
// src/component/forms/customer/CustomerDetailsBasicForm.tsx
import React, { useState } from 'react';
import { Form, Typography, Skeleton, Checkbox } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming commonOptions is available

const { Title } = Typography;

interface CustomerDetailsBasicFormProps {
    form: any; // Ant Design form instance
}

const CustomerDetailsBasicForm: React.FC<CustomerDetailsBasicFormProps> = ({ form }) => {
    // Watch value of 'isInternalCustomer' to conditionally render 'representsCompany'
    const isInternalCustomer = Form.useWatch('isInternalCustomer', form);

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Customer Details</Title>
            <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <InputBox label="Customer Name " name="customerName" inputPlaceholder="Enter Customer Name" rules={[{ required: true, message: 'Customer Name is required!' }]} max={250} />
                <SelectBox keyField="value"
                    valueField="label" label="Customer Type" name="customerType" selectOptions={commonOptions.filter(opt => ['Company', 'Individual'].includes(opt.label))} selectPlaceholder="Select Type" />
                <SelectBox keyField="value"
                    valueField="label" label="Customer Group" name="customerGroup" selectOptions={commonOptions.filter(opt => ['Enterprise', 'SMB', 'Startup'].includes(opt.label))} selectPlaceholder="Select Group" />
                <SelectBox keyField="value"
                    valueField="label" label="Territory" name="territory" selectOptions={commonOptions.filter(opt => ['North America', 'Europe', 'Asia'].includes(opt.label))} selectPlaceholder="Select Territory" />
                <SelectBox keyField="value"
                    valueField="label" label="From Lead" name="fromLead" selectOptions={commonOptions.filter(opt => ['Lead1', 'Lead2'].includes(opt.label))} selectPlaceholder="Select Lead" />
                <SelectBox keyField="value"
                    valueField="label" label="From Opportunity" name="fromOpportunity" selectOptions={commonOptions.filter(opt => ['Opp1', 'Opp2'].includes(opt.label))} selectPlaceholder="Select Opportunity" />
                <SelectBox keyField="value"
                    valueField="label" label="From Prospect" name="fromProspect" selectOptions={commonOptions.filter(opt => ['Pros1', 'Pros2'].includes(opt.label))} selectPlaceholder="Select Prospect" />
                <SelectBox keyField="value"
                    valueField="label" label="Account Manager" name="accountManager" selectOptions={commonOptions.filter(opt => ['John Doe', 'Jane Smith'].includes(opt.label))} selectPlaceholder="Select Manager" />
            </div>

            <Title level={4} className="mt-8 mb-4">Defaults</Title>
            <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <SelectBox keyField="value"
                    valueField="label" label="Billing Currency" name="billingCurrency" selectOptions={commonOptions.filter(opt => ['USD', 'EUR', 'INR'].includes(opt.label))} selectPlaceholder="Select Currency" />
                <SelectBox keyField="value"
                    valueField="label" label="Default Price List" name="defaultPriceList" selectOptions={commonOptions.filter(opt => ['Standard', 'Wholesale'].includes(opt.label))} selectPlaceholder="Select Price List" />
                <SelectBox keyField="value"
                    valueField="label" label="Default Company Bank Account" name="defaultCompanyBankAccount" selectOptions={commonOptions.filter(opt => ['Bank A', 'Bank B'].includes(opt.label))} selectPlaceholder="Select Bank Account" />

            </div>
            <Title level={4} className="mt-8 mb-4">Internal Customer</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <Form.Item name="isInternalCustomer" valuePropName="checked" className="col-span-full">
                    <Checkbox>Is Internal Customer</Checkbox>
                </Form.Item>
                {isInternalCustomer && (
                    <SelectBox keyField="value"
                        valueField="label" label="Represents Company " name="representsCompany" selectOptions={commonOptions.filter(opt => ['Company X', 'Company Y'].includes(opt.label))} selectPlaceholder="Select Company" rules={[{ required: true, message: 'Represents Company is required!' }]} />
                )}
            </div>

            <Title level={4} className=" mb-4">More Information</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <SelectBox keyField="value"
                    valueField="label" label="Market Segment" name="marketSegment" selectOptions={commonOptions.filter(opt => ['Enterprise', 'SMB', 'Startup'].includes(opt.label))} selectPlaceholder="Select Segment" />
                <InputBox label="Industry" name="industry" inputPlaceholder="Enter Industry" />
                <InputBox label="Website" name="website" inputPlaceholder="Enter Website URL" />
                <SelectBox keyField="value"
                    valueField="label" label="Print Language" name="printLanguage" selectOptions={commonOptions.filter(opt => ['English', 'Spanish', 'French'].includes(opt.label))} selectPlaceholder="Select Language" />
            </div>
            <h2 className='form-title'>Customer Details</h2>
            {/* <TextArea name="customerDetails" inputPlaceholder="Additional information regarding the customer" rows={4} autoSize={{ minRows: 4, maxRows: 6 }} /> */}
            <InputBox isTextArea label="Customer Details" name="customerDetails" inputPlaceholder="Additional information regarding the customer" />
        </div>
    );
};

export default CustomerDetailsBasicForm;
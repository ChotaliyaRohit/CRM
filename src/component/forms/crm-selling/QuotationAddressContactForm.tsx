// src/component/forms/quotation/QuotationAddressContactForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface QuotationAddressContactFormProps {
    form: any; // Ant Design form instance
}

const QuotationAddressContactForm: React.FC<QuotationAddressContactFormProps> = ({ form }) => {
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Billing Address</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Customer Address" name="customerBillingAddress" inputPlaceholder="Enter Customer Billing Address" />
                <InputBox label="Contact Person" name="billingContactPerson" inputPlaceholder="Enter Contact Person" />
            </div>

            <Title level={4} className="mt-8 mb-4">Shipping Address</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Shipping Address" name="shippingAddress" inputPlaceholder="Enter Shipping Address" />
            </div>

            <Title level={4} className="mt-8 mb-4">Company Address</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Company Address Name" name="companyAddressName" inputPlaceholder="Search or create" />
                <InputBox label="Company Contact Person" name="companyContactPerson" inputPlaceholder="Search or create" />
            </div>
        </div>
    );
};

export default QuotationAddressContactForm;
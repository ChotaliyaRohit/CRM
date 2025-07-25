// src/component/forms/customer/CustomerTaxForm.tsx
import React from 'react';
import { Form, Typography } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface CustomerTaxFormProps {
    form: any; // Ant Design form instance
}

const CustomerTaxForm: React.FC<CustomerTaxFormProps> = ({ form }) => {
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Tax Details</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="GSTIN / UIN" name="gstinUin" inputPlaceholder="Enter GSTIN / UIN" />
                <InputBox label="GST Category " name="gstCategory" inputPlaceholder="Enter GST Category" rules={[{ required: true, message: 'GST Category is required!' }]} />
                <InputBox label="PAN" name="pan" inputPlaceholder="Enter PAN" />
                <InputBox label="Tax Category" name="taxCategory" inputPlaceholder="Enter Tax Category" />
                <InputBox label="Tax ID" name="taxId" inputPlaceholder="Enter Tax ID" />
                <InputBox label="Tax Withholding Category" name="taxWithholdingCategory" inputPlaceholder="Enter Tax Withholding Category" />
            </div>
        </div>
    );
};

export default CustomerTaxForm;
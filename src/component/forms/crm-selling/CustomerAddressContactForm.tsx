// src/component/forms/customer/CustomerAddressContactForm.tsx
import React from 'react';
import { Form, Typography } from 'antd/es';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant';

const { Title } = Typography;

interface CustomerAddressContactFormProps {
    form: any; // Ant Design form instance
}

const CustomerAddressContactForm: React.FC<CustomerAddressContactFormProps> = ({ form }) => {
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Primary Address & Contact</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox label="Customer Primary Address" name="customerPrimaryAddress" selectOptions={commonOptions.filter(opt => ['Address 1', 'Address 2'].includes(opt.label))} selectPlaceholder="Select Address" keyField="value"
                    valueField="label" />
                <SelectBox keyField="value"
                    valueField="label" label="Customer Primary Contact" name="customerPrimaryContact" selectOptions={commonOptions.filter(opt => ['Contact 1', 'Contact 2'].includes(opt.label))} selectPlaceholder="Select Contact" />
            </div>
        </div>
    );
};

export default CustomerAddressContactForm;
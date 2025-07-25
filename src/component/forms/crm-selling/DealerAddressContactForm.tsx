// src/component/forms/dealer/DealerAddressContactForm.tsx
import React from 'react';
import { Form, Typography } from 'antd/es';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant';

const { Title } = Typography;

interface DealerAddressContactFormProps {
    form: any; // Ant Design form instance
    disabled?: boolean
}

const DealerAddressContactForm: React.FC<DealerAddressContactFormProps> = ({ form, disabled = false }) => {
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Primary Address & Contact</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox disabled={disabled} valueField='value' keyField='label' label="Dealer Primary Address" name="dealerPrimaryAddress" selectOptions={commonOptions} selectPlaceholder="Select Address" />
                <SelectBox disabled={disabled} valueField='value' keyField='label' label="Dealer Primary Contact" name="dealerPrimaryContact" selectOptions={commonOptions} selectPlaceholder="Select Contact" />
            </div>
        </div>
    );
};

export default DealerAddressContactForm;
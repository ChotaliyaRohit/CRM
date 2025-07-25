import React from 'react';
import { Typography } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface DealerTaxFormProps {
    form: any;
    disabled?: boolean;
}

const DealerTaxForm: React.FC<DealerTaxFormProps> = ({ form, disabled = false }) => {
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Tax Details</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox disabled={disabled} label="GSTIN / UIN" name="gstinUin" inputPlaceholder="Enter GSTIN / UIN" />
                <InputBox disabled={disabled} label="GST Category " name="gstCategory" inputPlaceholder="Enter GST Category" rules={[{ required: true, message: 'GST Category is required!' }]} />
                <InputBox disabled={disabled} label="PAN" name="pan" inputPlaceholder="Enter PAN" />
                <InputBox disabled={disabled} label="Tax Category" name="taxCategory" inputPlaceholder="Enter Tax Category" />
                <InputBox disabled={disabled} label="Tax ID" name="taxId" inputPlaceholder="Enter Tax ID" />
                <InputBox disabled={disabled} label="Tax Withholding Category" name="taxWithholdingCategory" inputPlaceholder="Enter Tax Withholding Category" />
            </div>
        </div>
    );
};

export default DealerTaxForm;
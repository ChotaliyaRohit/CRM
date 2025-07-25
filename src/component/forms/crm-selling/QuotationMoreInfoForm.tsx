// src/component/forms/quotation/QuotationMoreInfoForm.tsx
import React from 'react';
import { Form, Typography, Skeleton, Checkbox } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant';

const { Title } = Typography;

interface QuotationMoreInfoFormProps {
    form: any; // Ant Design form instance
}

const QuotationMoreInfoForm: React.FC<QuotationMoreInfoFormProps> = ({ form }) => {
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Printing Settings</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Letter Head" name="letterHead" inputPlaceholder="Search or create" />
                <InputBox label="Print Heading" name="printHeading" inputPlaceholder="Enter Print Heading" />
                <Form.Item name="groupSameItem" valuePropName="checked" className="col-span-full">
                    <Checkbox>Group Same Item</Checkbox>
                </Form.Item>
            </div>

            <Title level={4} className=" mb-4">Lost Reasons</Title>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Competitors" name="competitors" inputPlaceholder="Enter Competitors" />
            </div>

            <Title level={4} className="mt-8 mb-4">Additional Info</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox valueField='value' keyField='value'
                    label="Status"
                    name="status"
                    selectOptions={commonOptions.filter(opt => ['Draft', 'Submitted', 'Lost', 'Won'].includes(opt.label))}
                    selectPlaceholder="Select Status"
                    rules={[{ required: true, message: 'Status is required!' }]}
                />
                <SelectBox valueField='value' keyField='value'
                    label="Campaign"
                    name="campaign"
                    selectOptions={commonOptions.filter(opt => ['Summer Sale 2024', 'New Product Launch'].includes(opt.label))}
                    selectPlaceholder="Select Campaign"
                />
                <InputBox label="Supplier Quotation" name="supplierQuotation" inputPlaceholder="Enter Supplier Quotation" />
                <InputBox label="Territory" name="territory" inputPlaceholder="Enter Territory" />
                <InputBox label="Source" name="source" inputPlaceholder="Enter Source" />
            </div>
        </div>
    );
};

export default QuotationMoreInfoForm;
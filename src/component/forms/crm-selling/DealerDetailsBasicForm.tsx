import React from 'react';
import { Checkbox, Form, Typography } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant';

const { Title } = Typography;

interface DealerDetailsBasicFormProps {
    form: any;
    disabled?: boolean;
}

const DealerDetailsBasicForm: React.FC<DealerDetailsBasicFormProps> = ({ form, disabled = false }) => {
    const isInternalDealer = Form.useWatch('isInternalDealer', form);

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Dealer Details</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <InputBox disabled={disabled} label="Dealer Name " name="dealerName" inputPlaceholder="Enter Dealer Name" rules={[{ required: true, message: 'Dealer Name is required!' }]} max={250} />
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="Customer Type " name="customerType" selectOptions={commonOptions.filter(opt => ['Company', 'Individual'].includes(opt.label))} selectPlaceholder="Select Type" rules={[{ required: true, message: 'Customer Type is required!' }]} />
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="Dealer Group" name="dealerGroup" selectOptions={commonOptions.filter(opt => ['Premium', 'Standard', 'Associate'].includes(opt.label))} selectPlaceholder="Select Group" />
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="Territory" name="territory" selectOptions={commonOptions.filter(opt => ['North India', 'South India', 'East India', 'West India'].includes(opt.label))} selectPlaceholder="Select Territory" />
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="From Lead" name="fromLead" selectOptions={commonOptions.filter(opt => ['Lead A', 'Lead B'].includes(opt.label))} selectPlaceholder="Select Lead" />
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="From Opportunity" name="fromOpportunity" selectOptions={commonOptions.filter(opt => ['Opp A', 'Opp B'].includes(opt.label))} selectPlaceholder="Select Opportunity" />
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="From Prospect" name="fromProspect" selectOptions={commonOptions.filter(opt => ['Prospect A', 'Prospect B'].includes(opt.label))} selectPlaceholder="Select Prospect" />
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="Account Manager" name="accountManager" selectOptions={commonOptions.filter(opt => ['Manager 1', 'Manager 2'].includes(opt.label))} selectPlaceholder="Select Manager" />
            </div>

            <Title level={4} className="mt-8 mb-4">Defaults</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="Billing Currency" name="billingCurrency" selectOptions={commonOptions.filter(opt => ['INR', 'USD', 'EUR'].includes(opt.label))} selectPlaceholder="Select Currency" />
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="Default Price List" name="defaultPriceList" selectOptions={commonOptions.filter(opt => ['Dealer Price List', 'Retail Price List'].includes(opt.label))} selectPlaceholder="Select Price List" />
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="Default Company Bank Account" name="defaultCompanyBankAccount" selectOptions={commonOptions.filter(opt => ['Bank A Dealer', 'Bank B Dealer'].includes(opt.label))} selectPlaceholder="Select Bank Account" />
                <Form.Item name="isInternalDealer" valuePropName="checked" className="col-span-full">
                    <Checkbox disabled={disabled}>Is Internal Dealer</Checkbox>
                </Form.Item>
                {isInternalDealer && (
                    <SelectBox disabled={disabled} keyField='value' valueField='label' label="Represents Company " name="representsCompany" selectOptions={commonOptions.filter(opt => ['Company A', 'Company B'].includes(opt.label))} selectPlaceholder="Select Company" rules={[{ required: true, message: 'Represents Company is required!' }]} />
                )}
            </div>

            <Title level={4} className="mt-8 mb-4">More Information</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="Market Segment" name="marketSegment" selectOptions={commonOptions.filter(opt => ['Automotive', 'Electronics', 'Apparel'].includes(opt.label))} selectPlaceholder="Select Segment" />
                <InputBox disabled={disabled} label="Industry" name="industry" inputPlaceholder="Enter Industry" />
                <InputBox disabled={disabled} label="Website" name="website" inputPlaceholder="Enter Website URL" />
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="Print Language" name="printLanguage" selectOptions={commonOptions.filter(opt => ['English', 'Hindi', 'Gujarati'].includes(opt.label))} selectPlaceholder="Select Language" />
            </div>

            <Title level={5} className="mt-4 mb-4">Dealer Details</Title>
            <InputBox disabled={disabled} label="Dealer Details" isTextArea name="dealerDetails" inputPlaceholder="Additional information regarding the dealer" />
        </div>
    );
};

export default DealerDetailsBasicForm;
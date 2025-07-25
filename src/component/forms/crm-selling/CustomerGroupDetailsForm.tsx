// src/component/forms/customerGroup/CustomerGroupDetailsForm.tsx
import React, { useState, useEffect } from 'react';
import { Form, Typography, Checkbox, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { commonOptions } from '@/utils/constant';
import { PlusOutlined } from '@ant-design/icons';
import { DUMMY_CUSTOMER_GROUP_CREDIT_LIMITS } from '@/dummyData';
import { CustomerGroupCreditLimitColumns } from '@/component/columns/crm-selling/CustomerGroupCreditLimitColumns';

const { Title } = Typography;

interface CustomerGroupDetailsFormProps {
    form: any; // Ant Design form instance
    disabled: boolean;
}

const CustomerGroupDetailsForm: React.FC<CustomerGroupDetailsFormProps> = ({ form, disabled }) => {
    const [creditLimitsData, setCreditLimitsData] = useState<any[]>([]);

    useEffect(() => {
        setCreditLimitsData(form.getFieldValue('creditLimits') || DUMMY_CUSTOMER_GROUP_CREDIT_LIMITS);
    }, [form]);

    const handleAddRow = (type: 'creditLimits') => {
        let newRow: any = {};
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'creditLimits') {
            currentData = creditLimitsData;
            setData = setCreditLimitsData;
            formFieldName = 'creditLimits';
            newRow = { key: `CGCL${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, company: '', creditLimit: 0, bypassCreditLimitCheck: false };
        }

        const updatedData = [...currentData, newRow];
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.success(`New row added to ${type}!`);
    };

    const handleSaveInlineEdit = (type: 'creditLimits') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                let currentData: any[] = [];
                let setData: React.Dispatch<React.SetStateAction<any[]>>;
                let formFieldName: string;

                if (type === 'creditLimits') { currentData = creditLimitsData; setData = setCreditLimitsData; formFieldName = 'creditLimits'; }

                const updatedData = currentData.map((row: any) =>
                    row.key === updatedRecord.key ? updatedRecord : row
                );
                setData(updatedData);
                form.setFieldsValue({ [formFieldName]: updatedData });
                message.success(`Row saved successfully in ${type}!`);
                resolve();
            }, 300);
        });
    };

    const handleRemoveRow = (type: 'creditLimits') => (indexToRemove: number) => {
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'creditLimits') { currentData = creditLimitsData; setData = setCreditLimitsData; formFieldName = 'creditLimits'; }

        const updatedData = currentData.filter((_, index) => index !== indexToRemove);
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.info(`Row removed from ${type}!`);
    };

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Customer Group Details</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox disabled={disabled} label="Customer Group Name *" name="customerGroupName" inputPlaceholder="Enter Customer Group Name" rules={[{ required: true, message: 'Customer Group Name is required!' }]} />
                <SelectBox disabled={disabled} keyField='label' valueField='value' label="Parent Customer Group" name="parentCustomerGroup" selectOptions={commonOptions.filter(opt => ['All Customer Groups', 'Government', 'Non-Profit', 'Commercial', 'Individual'].includes(opt.label))} selectPlaceholder="Select Parent Customer Group" />
                <SelectBox disabled={disabled} keyField='label' valueField='value' label="Default Price List" name="defaultPriceList" selectOptions={commonOptions.filter(opt => ['Standard Selling', 'Wholesale Selling'].includes(opt.label))} selectPlaceholder="Select Price List" />
                <SelectBox disabled={disabled} keyField='label' valueField='value' label="Default Payment Terms Template" name="defaultPaymentTermsTemplate" selectOptions={commonOptions.filter(opt => ['Net 30', 'Net 60', 'Advance Payment'].includes(opt.label))} selectPlaceholder="Select Template" />
                <Form.Item name="isGroup" valuePropName="checked">
                    <Checkbox disabled={disabled}>Is Group</Checkbox>
                </Form.Item>
            </div>

            <Title level={4} className="mt-8 mb-4">Credit Limits</Title>
            <CommonTableComponent
                columns={CustomerGroupCreditLimitColumns(handleRemoveRow('creditLimits'))}
                data={creditLimitsData}
                allowInlineEdit={!disabled}
                onSaveInlineEdit={handleSaveInlineEdit('creditLimits')}
            // pagination={false}
            // rowKey="key"
            />
            {!disabled && <Button type="dashed" onClick={() => handleAddRow('creditLimits')} icon={<PlusOutlined />} className="mt-4">
                Add Row
            </Button>}
        </div>
    );
};

export default CustomerGroupDetailsForm;
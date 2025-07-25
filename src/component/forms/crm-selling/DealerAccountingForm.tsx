// src/component/forms/dealer/DealerAccountingForm.tsx
import React, { useState, useEffect } from 'react';
import { Form, Typography, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { commonOptions } from '@/utils/constant';
import { PlusOutlined } from '@ant-design/icons';
import {
    DUMMY_DEALER_CREDIT_LIMITS,
    DUMMY_DEALER_DEFAULT_ACCOUNTS
} from '@/dummyData';
import { DealerCreditLimitColumns } from '@/component/columns/crm-selling/DealerCreditLimitColumns';
import { DealerDefaultAccountColumns } from '@/component/columns/crm-selling/DealerDefaultAccountColumns';

const { Title } = Typography;

interface DealerAccountingFormProps {
    form: any; // Ant Design form instance
    initialTableData?: {
        creditLimits?: any[];
        defaultAccounts?: any[];
    };
    setInitialTableData?: {
        setCreditLimits?: React.Dispatch<React.SetStateAction<any[]>>;
        setDefaultAccounts?: React.Dispatch<React.SetStateAction<any[]>>;
    };
    disabled?: boolean
}

const DealerAccountingForm: React.FC<DealerAccountingFormProps> = ({ form, initialTableData, setInitialTableData, disabled }) => {
    // Local states for tables, initialized from props or dummy data
    const [creditLimitsData, setCreditLimitsData] = useState<any[]>(initialTableData?.creditLimits || DUMMY_DEALER_CREDIT_LIMITS);
    const [defaultAccountsData, setDefaultAccountsData] = useState<any[]>(initialTableData?.defaultAccounts || DUMMY_DEALER_DEFAULT_ACCOUNTS);

    useEffect(() => {
        // Update local states if initialTableData props change
        if (initialTableData?.creditLimits) setCreditLimitsData(initialTableData.creditLimits);
        if (initialTableData?.defaultAccounts) setDefaultAccountsData(initialTableData.defaultAccounts);
    }, [initialTableData]);

    // Sync form with local table data changes
    useEffect(() => {
        form.setFieldsValue({
            creditLimits: creditLimitsData,
            defaultAccounts: defaultAccountsData,
        });
    }, [creditLimitsData, defaultAccountsData, form]);


    // Generic handler for adding a new row to any nested table
    const handleAddRow = (type: 'creditLimits' | 'defaultAccounts') => {
        let newRow: any = {};
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        switch (type) {
            case 'creditLimits':
                currentData = creditLimitsData;
                setData = setCreditLimitsData;
                formFieldName = 'creditLimits';
                newRow = { key: `DCL${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, company: '', creditLimit: 0, bypassCreditLimitCheck: false };
                break;
            case 'defaultAccounts':
                currentData = defaultAccountsData;
                setData = setDefaultAccountsData;
                formFieldName = 'defaultAccounts';
                newRow = { key: `DDA${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, company: '', defaultAccount: '' };
                break;
            default:
                return;
        }

        const updatedData = [...currentData, newRow];
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.success(`New row added to ${type}!`);
    };

    // Generic handler for saving inline edits for any nested table
    const handleSaveInlineEdit = (type: 'creditLimits' | 'defaultAccounts') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                let currentData: any[] = [];
                let setData: React.Dispatch<React.SetStateAction<any[]>>;
                let formFieldName: string;

                switch (type) {
                    case 'creditLimits': currentData = creditLimitsData; setData = setCreditLimitsData; formFieldName = 'creditLimits'; break;
                    case 'defaultAccounts': currentData = defaultAccountsData; setData = setDefaultAccountsData; formFieldName = 'defaultAccounts'; break;
                    default: return;
                }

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

    // Generic handler for removing a row from any nested table
    const handleRemoveRow = (type: 'creditLimits' | 'defaultAccounts') => (indexToRemove: number) => {
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        switch (type) {
            case 'creditLimits': currentData = creditLimitsData; setData = setCreditLimitsData; formFieldName = 'creditLimits'; break;
            case 'defaultAccounts': currentData = defaultAccountsData; setData = setDefaultAccountsData; formFieldName = 'defaultAccounts'; break;
            default: return;
        }

        const updatedData = currentData.filter((_, index) => index !== indexToRemove);
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.info(`Row removed from ${type}!`);
    };

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Credit Limit & Payment Terms</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4 mb-4">
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="Default Payment Terms Template" name="defaultPaymentTermsTemplate" selectOptions={commonOptions.filter(opt => ['Dealer Standard', 'Dealer Advance'].includes(opt.label))} selectPlaceholder="Select Template" />
            </div>
            <CommonTableComponent
                columns={DealerCreditLimitColumns(handleRemoveRow('creditLimits'), disabled)}
                data={creditLimitsData}
                allowInlineEdit={!disabled && true}
                onSaveInlineEdit={handleSaveInlineEdit('creditLimits')}
            // pagination={false}
            // rowKey="key"
            />
            {!disabled && <Button type="dashed" onClick={() => handleAddRow('creditLimits')} icon={<PlusOutlined />} >
                Add Row
            </Button>}

            <Title level={4} className="mt-8 mb-4">Default Accounts</Title>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <Typography.Text className="mb-2 block">Mention if non-standard Receivable account</Typography.Text>
            </div>
            <CommonTableComponent
                columns={DealerDefaultAccountColumns(handleRemoveRow('defaultAccounts'), disabled)}
                data={defaultAccountsData}
                allowInlineEdit={!disabled && true}
                onSaveInlineEdit={handleSaveInlineEdit('defaultAccounts')}
            // pagination={false}
            // rowKey="key"
            />
            {!disabled && <Button type="dashed" onClick={() => handleAddRow('defaultAccounts')} icon={<PlusOutlined />} >
                Add Row
            </Button>}

            <Title level={4} className="mt-8 mb-4">Loyalty Points</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox disabled={disabled} keyField='value' valueField='label' label="Loyalty Program" name="loyaltyProgram" selectOptions={commonOptions.filter(opt => ['Platinum Dealer', 'Gold Dealer', 'Silver Dealer'].includes(opt.label))} selectPlaceholder="Select Program" />
            </div>
        </div>
    );
};

export default DealerAccountingForm;
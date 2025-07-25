import React, { useState, useEffect } from 'react';
import { Form, Typography, Skeleton, Button, Checkbox, message, Select } from 'antd/es';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { PlusOutlined } from '@ant-design/icons';
import InputBox from '@/component/commons/commonInput/Input';
import { CustomerDefaultAccountsColumns } from '@/component/columns/crm-selling/CustomerColumns';
import { CustomerCreditLimitColumns } from '@/component/columns/crm-selling/CustomerCreditLimitColumns';
import { DUMMY_CUSTOMER_CREDIT_LIMIT, DUMMY_CUSTOMER_DEFAULT_ACCOUNTS } from '@/dummyData';


const { Title } = Typography;
const { Option } = Select;

interface CustomerAccountingFormProps {
    form: any; // Ant Design form instance
}

const CustomerAccountingForm: React.FC<CustomerAccountingFormProps> = ({ form }) => {
    const [creditLimitData, setCreditLimitData] = useState<any[]>(DUMMY_CUSTOMER_CREDIT_LIMIT);
    const [defaultAccountsData, setDefaultAccountsData] = useState<any[]>(DUMMY_CUSTOMER_DEFAULT_ACCOUNTS);

    const [selectedKeys, setSelectedKeys] = useState<Record<string, React.Key[]>>({
        creditLimitKey: [],
        defaultAccountsKey: [],
    });

    useEffect(() => {
        // Initialize form fields if needed
        form.setFieldsValue({
            defaultPaymentTermsTemplate: form.getFieldValue('defaultPaymentTermsTemplate') || '',
            loyaltyProgram: form.getFieldValue('loyaltyProgram') || '',
            creditLimitTable: form.getFieldValue('creditLimitTable') || DUMMY_CUSTOMER_CREDIT_LIMIT,
            defaultAccountsTable: form.getFieldValue('defaultAccountsTable') || DUMMY_CUSTOMER_DEFAULT_ACCOUNTS,
        });

        setCreditLimitData(form.getFieldValue('creditLimitTable') || DUMMY_CUSTOMER_CREDIT_LIMIT);
        setDefaultAccountsData(form.getFieldValue('defaultAccountsTable') || DUMMY_CUSTOMER_DEFAULT_ACCOUNTS);

    }, [form]);


    const handleRowSelect = (type: 'creditLimitKey' | 'defaultAccountsKey') => (keys: React.Key[]) => {
        setSelectedKeys(prev => ({ ...prev, [type]: keys }));
    };

    const handleAddRow = (type: 'creditLimitKey' | 'defaultAccountsKey') => {
        if (type === 'creditLimitKey') {
            const newKey = `CL${creditLimitData.length + 1}-${Date.now()}`;
            const newRow = {
                key: newKey,
                no: creditLimitData.length + 1,
                company: 'New Company',
                creditLimit: '0.00',
                bypassCreditCheck: false,
            };
            const updatedData = [...creditLimitData, newRow];
            setCreditLimitData(updatedData);
            form.setFieldsValue({ creditLimitTable: updatedData });
            message.success('New credit limit row added!');
        } else if (type === 'defaultAccountsKey') {
            const newKey = `DA${defaultAccountsData.length + 1}-${Date.now()}`;
            const newRow = {
                key: newKey,
                no: defaultAccountsData.length + 1,
                company: 'New Company',
                defaultAccount: 'Select Account',
            };
            const updatedData = [...defaultAccountsData, newRow];
            setDefaultAccountsData(updatedData);
            form.setFieldsValue({ defaultAccountsTable: updatedData });
            message.success('New default account row added!');
        }
    };

    const handleSaveInlineEdit = (type: 'creditLimitKey' | 'defaultAccountsKey') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                if (type === 'creditLimitKey') {
                    const updatedData = creditLimitData.map((row: any) =>
                        row.key === updatedRecord.key ? updatedRecord : row
                    );
                    setCreditLimitData(updatedData);
                    form.setFieldsValue({ creditLimitTable: updatedData });
                    message.success(`Credit limit for ${updatedRecord.company} saved!`);
                } else if (type === 'defaultAccountsKey') {
                    const updatedData = defaultAccountsData.map((row: any) =>
                        row.key === updatedRecord.key ? updatedRecord : row
                    );
                    setDefaultAccountsData(updatedData);
                    form.setFieldsValue({ defaultAccountsTable: updatedData });
                    message.success(`Default account for ${updatedRecord.company} saved!`);
                }
                resolve();
            }, 300);
        });
    };

    return (
        <div className="p-4">
            <Title level={4} className=" mb-4">Credit Limit & Payment Terms</Title>
            <div className="grid grid-cols-3 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <Form.Item name="defaultPaymentTermsTemplate" label="Default Payment Terms Template">
                        <Select placeholder="Select template">
                            <Option value="template1">Template 1</Option>
                            <Option value="template2">Template 2</Option>
                        </Select>
                    </Form.Item>
                </Skeleton>
            </div>

            <div className="mt-4">
                <CommonTableComponent
                    columns={CustomerCreditLimitColumns(handleSaveInlineEdit('creditLimitKey'))}
                    data={creditLimitData}
                    allowInlineEdit
                    onSaveInlineEdit={handleSaveInlineEdit('creditLimitKey')}
                    allowRowSelect
                    onRowSelect={handleRowSelect('creditLimitKey')}
                    selectedRowKeys={selectedKeys.creditLimitKey}
                />
                <Button
                    type="dashed"
                    onClick={() => handleAddRow('creditLimitKey')}
                    className="mt-2"
                    icon={<PlusOutlined />}
                >
                    Add Row
                </Button>
            </div>

            <Title level={4} className="mt-8 mb-4">Default Accounts</Title>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Mention if non - standard Receivable Account"
                        name="nonStandardReceivableAccount"
                        inputPlaceholder="Enter account details"
                    />
                </Skeleton>
            </div>
            <div className="mt-4">
                <CommonTableComponent
                    columns={CustomerDefaultAccountsColumns()}
                    // columns={CustomerDefaultAccountsColumns()}
                    data={defaultAccountsData}
                    allowInlineEdit
                    onSaveInlineEdit={handleSaveInlineEdit('defaultAccountsKey')}
                    allowRowSelect
                    onRowSelect={handleRowSelect('defaultAccountsKey')}
                    selectedRowKeys={selectedKeys.defaultAccountsKey}
                />
                <Button
                    type="dashed"
                    onClick={() => handleAddRow('defaultAccountsKey')}
                    className="mt-2"
                    icon={<PlusOutlined />}
                >
                    Add Row
                </Button>
            </div>

            <Title level={4} className="mt-8 mb-4">Loyalty Points</Title>
            <div className="grid grid-cols-3 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <Form.Item name="loyaltyProgram" label="Loyalty Program">
                        <Select placeholder="Select program">
                            <Option value="program1">Program A</Option>
                            <Option value="program2">Program B</Option>
                        </Select>
                    </Form.Item>
                </Skeleton>
            </div>
        </div>
    );
};

export default CustomerAccountingForm;
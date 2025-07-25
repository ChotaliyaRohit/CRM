import React, { useState, useEffect } from 'react';
import { Form, Typography, Skeleton, Button, Select, message } from 'antd/es';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { PlusOutlined } from '@ant-design/icons';
import InputBox from '@/component/commons/commonInput/Input';
import { DUMMY_CUSTOMER_SALES_TEAM } from '@/dummyData';

// DUMMY DATA (You should replace this with actual data fetching/management)


// DUMMY COLUMN DEFINITIONS (Based on screenshot)
// Note: The screenshot uses similar columns to ProspectOpportunityColumns but has specific titles.
// If ProspectOpportunityColumns() is dynamic and can handle these, use it.
// Otherwise, define explicitly here or in a separate file if these are unique.
const CustomerSalesTeamColumns = (onSaveInlineEdit: (record: any) => Promise<void>) => [
    {
        title: 'No.',
        dataIndex: 'no',
        key: 'no',
        width: 60,
    },
    {
        title: 'Sales Person',
        dataIndex: 'salesPerson',
        key: 'salesPerson',
        editable: true,
        render: (text: string) => <InputBox value={text} />,
        onSave: (record: any, value: string) => {
            record.salesPerson = value;
            return onSaveInlineEdit(record);
        },
    },
    {
        title: 'Contribution (%)',
        dataIndex: 'contribution',
        key: 'contribution',
        editable: true,
        render: (text: string) => <InputBox value={text} />,
        onSave: (record: any, value: string) => {
            record.contribution = value;
            return onSaveInlineEdit(record);
        },
    },
    {
        title: 'Contribution to Net Total',
        dataIndex: 'contributionToNetTotal',
        key: 'contributionToNetTotal',
        editable: true,
        render: (text: string) => <InputBox value={text} />,
        onSave: (record: any, value: string) => {
            record.contributionToNetTotal = value;
            return onSaveInlineEdit(record);
        },
    },
    {
        title: 'Commission Rate',
        dataIndex: 'commissionRate',
        key: 'commissionRate',
        editable: true,
        render: (text: string) => <InputBox value={text} />,
        onSave: (record: any, value: string) => {
            record.commissionRate = value;
            return onSaveInlineEdit(record);
        },
    },
    {
        title: 'Incentives',
        dataIndex: 'incentives',
        key: 'incentives',
        editable: true,
        render: (text: string) => <InputBox value={text} />,
        onSave: (record: any, value: string) => {
            record.incentives = value;
            return onSaveInlineEdit(record);
        },
    },
    {
        title: 'Actions',
        key: 'actions',
        render: (_: any, record: any, index: number) => (
            <Button type="link" onClick={() => message.info(`Edit row ${index + 1}`)}>
                <PlusOutlined rotate={45} />
            </Button>
        ),
    },
];


const { Title } = Typography;
const { Option } = Select;

interface CustomerSalesTeamFormProps {
    form: any; // Ant Design form instance
}

const CustomerSalesTeamForm: React.FC<CustomerSalesTeamFormProps> = ({ form }) => {
    const [salesTeamData, setSalesTeamData] = useState<any[]>(DUMMY_CUSTOMER_SALES_TEAM);

    const [selectedKeys, setSelectedKeys] = useState<Record<string, React.Key[]>>({
        salesTeamKey: [],
    });

    useEffect(() => {
        // Initialize form fields if needed
        form.setFieldsValue({
            salesPartner: form.getFieldValue('salesPartner') || '',
            commissionRateLoyalty: form.getFieldValue('commissionRateLoyalty') || '', // Different name to avoid conflict
            salesTeamTable: form.getFieldValue('salesTeamTable') || DUMMY_CUSTOMER_SALES_TEAM,
        });

        setSalesTeamData(form.getFieldValue('salesTeamTable') || DUMMY_CUSTOMER_SALES_TEAM);
    }, [form]);

    const handleRowSelect = (type: 'salesTeamKey') => (keys: React.Key[]) => {
        setSelectedKeys(prev => ({ ...prev, [type]: keys }));
    };

    const handleAddRow = (type: 'salesTeamKey') => {
        if (type === 'salesTeamKey') {
            const newKey = `ST${salesTeamData.length + 1}-${Date.now()}`;
            const newRow = {
                key: newKey,
                no: salesTeamData.length + 1,
                salesPerson: 'New Sales Person',
                contribution: '0.0000',
                contributionToNetTotal: '0.00',
                commissionRate: '0.00',
                incentives: '0.00',
            };
            const updatedData = [...salesTeamData, newRow];
            setSalesTeamData(updatedData);
            form.setFieldsValue({ salesTeamTable: updatedData });
            message.success('New sales team row added!');
        }
    };

    const handleSaveInlineEdit = (type: 'salesTeamKey') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                if (type === 'salesTeamKey') {
                    const updatedData = salesTeamData.map((row: any) =>
                        row.key === updatedRecord.key ? updatedRecord : row
                    );
                    setSalesTeamData(updatedData);
                    form.setFieldsValue({ salesTeamTable: updatedData });
                    message.success(`Sales team member ${updatedRecord.salesPerson} saved!`);
                }
                resolve();
            }, 300);
        });
    };

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Sales Team</Title>
            <div className="mt-4">
                <CommonTableComponent
                    columns={CustomerSalesTeamColumns(handleSaveInlineEdit('salesTeamKey'))} // Using specific columns for now
                    data={salesTeamData}
                    allowInlineEdit
                    onSaveInlineEdit={handleSaveInlineEdit('salesTeamKey')}
                    allowRowSelect
                    onRowSelect={handleRowSelect('salesTeamKey')}
                    selectedRowKeys={selectedKeys.salesTeamKey}
                />
                <Button
                    type="dashed"
                    onClick={() => handleAddRow('salesTeamKey')}
                    className="mt-2"
                    icon={<PlusOutlined />}
                >
                    Add Row
                </Button>
            </div>

            <Title level={4} className="mt-8 mb-4">Loyalty Points</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <Form.Item name="salesPartner" label="Sales Partner">
                        <Select placeholder="Select sales partner">
                            <Option value="partner1">Partner X</Option>
                            <Option value="partner2">Partner Y</Option>
                        </Select>
                    </Form.Item>
                </Skeleton>
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Commission Rate"
                        name="commissionRateLoyalty"
                        inputPlaceholder="Enter commission rate"
                        rules={[]} // Add rules if needed
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default CustomerSalesTeamForm;
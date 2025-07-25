// src/component/forms/salesOrder/SalesOrderMoreInfoForm.tsx
import React, { useState, useEffect } from 'react';
import { Form, Typography, Skeleton, Checkbox, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { commonOptions } from '@/utils/constant';
import { PlusOutlined } from '@ant-design/icons';
import { DUMMY_SALES_ORDER_SALES_TEAM } from '@/dummyData';
import { SalesOrderSalesTeamColumns } from '@/component/columns/crm-selling/SalesOrderSalesTeamColumns';
import Datepicker from '@/component/commons/commondatepicker/datepicker';

const { Title } = Typography;

interface SalesOrderMoreInfoFormProps {
    form: any; // Ant Design form instance
}

const SalesOrderMoreInfoForm: React.FC<SalesOrderMoreInfoFormProps> = ({ form }) => {
    const [salesTeamData, setSalesTeamData] = useState<any[]>([]);
    const [isAutoRepeat, setIsAutoRepeat] = useState(false);
    const [isInternalCustomer, setIsInternalCustomer] = useState(false);


    useEffect(() => {
        setSalesTeamData(form.getFieldValue('salesTeam') || DUMMY_SALES_ORDER_SALES_TEAM);
        setIsAutoRepeat(form.getFieldValue('autoRepeat') || false); // Assuming 'autoRepeat' is the form field for checkbox
        setIsInternalCustomer(form.getFieldValue('isInternalCustomer') || false); // Assuming 'isInternalCustomer' is the form field for checkbox
    }, [form]);

    const handleAddRow = (type: 'salesTeam') => {
        let newRow: any = {};
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'salesTeam') {
            currentData = salesTeamData;
            setData = setSalesTeamData;
            formFieldName = 'salesTeam';
            newRow = { key: `SOST${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, salesPerson: '', contribution: 0, netTotal: 0, commissionRate: 0, incentives: 0 };
        }

        const updatedData = [...currentData, newRow];
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.success(`New row added to ${type}!`);
    };

    const handleSaveInlineEdit = (type: 'salesTeam') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                let currentData: any[] = [];
                let setData: React.Dispatch<React.SetStateAction<any[]>>;
                let formFieldName: string;

                if (type === 'salesTeam') { currentData = salesTeamData; setData = setSalesTeamData; formFieldName = 'salesTeam'; }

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

    const handleRemoveRow = (type: 'salesTeam') => (indexToRemove: number) => {
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'salesTeam') { currentData = salesTeamData; setData = setSalesTeamData; formFieldName = 'salesTeam'; }

        const updatedData = currentData.filter((_, index) => index !== indexToRemove);
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.info(`Row removed from ${type}!`);
    };

    const handleAutoRepeatChange = (e: any) => {
        const checked = e.target.checked;
        setIsAutoRepeat(checked);
        form.setFieldsValue({ autoRepeat: checked });
    };

    const handleInternalCustomerChange = (e: any) => {
        const checked = e.target.checked;
        setIsInternalCustomer(checked);
        form.setFieldsValue({ isInternalCustomer: checked });
    };

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Printing Settings</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox valueField='value' keyField='value' label="Status" name="status" selectOptions={commonOptions.filter(opt => ['Draft', 'Submitted', 'Sales Order', 'Cancelled'].includes(opt.label))} selectPlaceholder="Select Status" rules={[{ required: true, message: 'Status is required!' }]} />
            </div>

            <Title level={4} className="mt-8 mb-4">Commission</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Sales Partner" name="salesPartner" inputPlaceholder="Enter Sales Partner" />
                <InputBox label="Amount Eligible for Commission" name="amountEligibleForCommission" inputPlaceholder="Enter Amount" type="number" validateAsNumber={true} min={0} />
                <InputBox label="Commission Rate" name="commissionRate" inputPlaceholder="Enter Rate" validateAsNumber={true} min={0} max={1} step={0.01} />
                <InputBox label="Total Commission" name="totalCommission" inputPlaceholder="Total Commission" disabled />
            </div>

            <Title level={4} className="mt-8 mb-4">Sales Team</Title>
            <CommonTableComponent
                columns={SalesOrderSalesTeamColumns(handleRemoveRow('salesTeam'))}
                data={salesTeamData}
                allowInlineEdit
                onSaveInlineEdit={handleSaveInlineEdit('salesTeam')}
                allowRowSelect={true}
            // pagination={false}
            // rowKey="key"
            />
            <Button type="dashed" onClick={() => handleAddRow('salesTeam')} icon={<PlusOutlined />} className="mt-4">
                Add Row
            </Button>

            <Title level={4} className="mt-8 mb-4">Auto Repeat</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Form.Item name="autoRepeat" valuePropName="checked">
                    <Checkbox onChange={handleAutoRepeatChange}>Auto Repeat</Checkbox>
                </Form.Item>
                {isAutoRepeat && (
                    <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                        <Datepicker label="From Date" name="autoRepeatFromDate" placeholder="Select From Date" />
                        <Datepicker label="To Date" name="autoRepeatToDate" placeholder="Select To Date" />
                    </div>
                )}
            </div>

            <Title level={4} className="mt-8 mb-4">Print Settings</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Form.Item name="groupSameItem" valuePropName="checked" className="col-span-full">
                    <Checkbox>Group Same Item</Checkbox>
                </Form.Item>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">

                    <InputBox label="Letter Head" name="letterHead" inputPlaceholder="Search or create" />
                    <InputBox label="Print Heading" name="printHeading" inputPlaceholder="Enter Print Heading" />
                </div>
            </div>

            <Title level={4} className="mt-8 mb-4">Additional Info</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Form.Item name="isInternalCustomer" valuePropName="checked">
                    <Checkbox onChange={handleInternalCustomerChange}>Is Internal Customer</Checkbox>
                </Form.Item>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">

                    <InputBox label="Source" name="source" inputPlaceholder="Enter Source" />
                    <SelectBox valueField='value' keyField='value' label="Campaign" name="campaign" selectOptions={commonOptions.filter(opt => ['Summer Sale 2024', 'New Product Launch'].includes(opt.label))} selectPlaceholder="Select Campaign" />
                </div> </div>
        </div>
    );
};

export default SalesOrderMoreInfoForm;
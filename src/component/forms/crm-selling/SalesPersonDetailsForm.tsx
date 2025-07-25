// src/component/forms/salesPerson/SalesPersonDetailsForm.tsx
import React, { useState, useEffect } from 'react';
import { Form, Typography, Skeleton, Checkbox, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { commonOptions } from '@/utils/constant'; // Assuming employee and parent sales person options
import { PlusOutlined } from '@ant-design/icons';
import { DUMMY_SALES_PERSON_TARGETS } from '@/dummyData';
import { SalesPersonTargetColumns } from '@/component/columns/crm-selling/SalesPersonTargetColumns';

const { Title } = Typography;

interface SalesPersonDetailsFormProps {
    form: any; // Ant Design form instance
}

const SalesPersonDetailsForm: React.FC<SalesPersonDetailsFormProps> = ({ form }) => {
    const [salesPersonTargetsData, setSalesPersonTargetsData] = useState<any[]>([]);

    useEffect(() => {
        setSalesPersonTargetsData(form.getFieldValue('salesPersonTargets') || DUMMY_SALES_PERSON_TARGETS);
    }, [form]);

    const handleAddRow = (type: 'salesPersonTargets') => {
        let newRow: any = {};
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'salesPersonTargets') {
            currentData = salesPersonTargetsData;
            setData = setSalesPersonTargetsData;
            formFieldName = 'salesPersonTargets';
            newRow = { key: `SPRT${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, itemGroup: '', fiscalYear: '', targetQty: 0, targetAmount: 0, targetDistribution: 0 };
        }

        const updatedData = [...currentData, newRow];
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.success(`New row added to ${type}!`);
    };

    const handleSaveInlineEdit = (type: 'salesPersonTargets') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                let currentData: any[] = [];
                let setData: React.Dispatch<React.SetStateAction<any[]>>;
                let formFieldName: string;

                if (type === 'salesPersonTargets') { currentData = salesPersonTargetsData; setData = setSalesPersonTargetsData; formFieldName = 'salesPersonTargets'; }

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

    const handleRemoveRow = (type: 'salesPersonTargets') => (indexToRemove: number) => {
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'salesPersonTargets') { currentData = salesPersonTargetsData; setData = setSalesPersonTargetsData; formFieldName = 'salesPersonTargets'; }

        const updatedData = currentData.filter((_, index) => index !== indexToRemove);
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.info(`Row removed from ${type}!`);
    };

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Name and Employee ID</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Sales Person Name " name="salesPersonName" inputPlaceholder="Enter Name" rules={[{ required: true, message: 'Sales Person Name is required!' }]} />
                <SelectBox keyField='value' valueField='label' label="Employee" name="employee" selectOptions={commonOptions.filter(opt => ['Employee A', 'Employee B'].includes(opt.label))} selectPlaceholder="Select Employee" />
                <SelectBox keyField='value' valueField='label' label="Parent Sales Person" name="parentSalesPerson" selectOptions={commonOptions.filter(opt => ['John Doe', 'Alice Johnson'].includes(opt.label))} selectPlaceholder="Select Parent" />
                <InputBox label="Commission Rate" name="commissionRate" inputPlaceholder="Enter Rate" validateAsNumber={true} min={0} max={1} step={0.01} />
                <Form.Item name="isGroup" valuePropName="checked">
                    <Checkbox>Is Group</Checkbox>
                </Form.Item>
                <Form.Item name="isEnabled" valuePropName="checked">
                    <Checkbox>Is Enabled</Checkbox>
                </Form.Item>
            </div>

            <Title level={4} className="mt-8 mb-4">Sales Person Targets</Title>
            <Typography.Text className="block mb-4">Set targets Item Group-Wise for this Sales Person</Typography.Text>
            <CommonTableComponent
                columns={SalesPersonTargetColumns(handleRemoveRow('salesPersonTargets'))}
                data={salesPersonTargetsData}
                allowInlineEdit
                allowRowSelect={true}
                onSaveInlineEdit={handleSaveInlineEdit('salesPersonTargets')}
            // pagination={false}
            // rowKey="key"
            />
            <Button type="dashed" onClick={() => handleAddRow('salesPersonTargets')} icon={<PlusOutlined />} className="mt-4">
                Add Row
            </Button>
        </div>
    );
};

export default SalesPersonDetailsForm;
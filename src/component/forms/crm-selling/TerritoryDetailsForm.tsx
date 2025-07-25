// src/component/forms/territory/TerritoryDetailsForm.tsx
import React, { useState, useEffect } from 'react';
import { Form, Typography, Skeleton, Checkbox, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { commonOptions } from '@/utils/constant';
import { PlusOutlined } from '@ant-design/icons';
import { DUMMY_TERRITORY_TARGETS } from '@/dummyData';
import { TerritoryTargetColumns } from '@/component/columns/crm-selling/TerritoryTargetColumns';

const { Title } = Typography;

interface TerritoryDetailsFormProps {
    form: any; // Ant Design form instance
}

const TerritoryDetailsForm: React.FC<TerritoryDetailsFormProps> = ({ form }) => {
    const [territoryTargetsData, setTerritoryTargetsData] = useState<any[]>([]);

    useEffect(() => {
        setTerritoryTargetsData(form.getFieldValue('territoryTargets') || DUMMY_TERRITORY_TARGETS);
    }, [form]);

    const handleAddRow = (type: 'territoryTargets') => {
        let newRow: any = {};
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'territoryTargets') {
            currentData = territoryTargetsData;
            setData = setTerritoryTargetsData;
            formFieldName = 'territoryTargets';
            newRow = { key: `TT${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, itemGroup: '', fiscalYear: '', targetQty: 0, targetAmount: 0, targetDistribution: 0 };
        }

        const updatedData = [...currentData, newRow];
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.success(`New row added to ${type}!`);
    };

    const handleSaveInlineEdit = (type: 'territoryTargets') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                let currentData: any[] = [];
                let setData: React.Dispatch<React.SetStateAction<any[]>>;
                let formFieldName: string;

                if (type === 'territoryTargets') { currentData = territoryTargetsData; setData = setTerritoryTargetsData; formFieldName = 'territoryTargets'; }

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

    const handleRemoveRow = (type: 'territoryTargets') => (indexToRemove: number) => {
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'territoryTargets') { currentData = territoryTargetsData; setData = setTerritoryTargetsData; formFieldName = 'territoryTargets'; }

        const updatedData = currentData.filter((_, index) => index !== indexToRemove);
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.info(`Row removed from ${type}!`);
    };

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Territory Information</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Territory Name *" name="territoryName" inputPlaceholder="Enter Territory Name" rules={[{ required: true, message: 'Territory Name is required!' }]} />
                <SelectBox keyField='value' valueField='label' label="Parent Territory" name="parentTerritory" selectOptions={commonOptions.filter(opt => ['All Territories', 'North Region', 'South Region', 'East Region', 'West Region'].includes(opt.label))} selectPlaceholder="Select Parent Territory" />
                <InputBox label="Territory Manager" name="territoryManager" inputPlaceholder="For reference" />
                <Form.Item name="isGroup" valuePropName="checked">
                    <Checkbox>Is Group</Checkbox>
                </Form.Item>
            </div>

            <Title level={4} className="mt-8 mb-4">Territory Targets</Title>
            <Typography.Text className="block mb-4">Set Item Group-wise budgets on this Territory. You can also include seasonality by setting the Distribution.</Typography.Text>
            <CommonTableComponent
                columns={TerritoryTargetColumns(handleRemoveRow('territoryTargets'))}
                data={territoryTargetsData}
                allowInlineEdit
                onSaveInlineEdit={handleSaveInlineEdit('territoryTargets')}
                allowRowSelect
            // pagination={false}
            // rowKey="key"
            />
            <Button type="dashed" onClick={() => handleAddRow('territoryTargets')} icon={<PlusOutlined />} className="mt-4">
                Add Row
            </Button>
        </div>
    );
};

export default TerritoryDetailsForm;
// src/component/forms/salesPartner/SalesPartnerDetailsForm.tsx
import React, { useState, useEffect } from 'react';
import { Form, Typography, Skeleton, Checkbox, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { commonOptions } from '@/utils/constant';
import { PlusOutlined } from '@ant-design/icons';
import { DUMMY_SALES_PARTNER_TARGETS } from '@/dummyData';
import { SalesPartnerTargetColumns } from '@/component/columns/crm-selling/SalesPartnerTargetColumns';

const { Title } = Typography;

interface SalesPartnerDetailsFormProps {
    form: any; // Ant Design form instance
}

const SalesPartnerDetailsForm: React.FC<SalesPartnerDetailsFormProps> = ({ form }) => {
    const [salesPartnerTargetsData, setSalesPartnerTargetsData] = useState<any[]>([]);

    useEffect(() => {
        setSalesPartnerTargetsData(form.getFieldValue('salesPartnerTargets') || DUMMY_SALES_PARTNER_TARGETS);
    }, [form]);

    const handleAddRow = (type: 'salesPartnerTargets') => {
        let newRow: any = {};
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'salesPartnerTargets') {
            currentData = salesPartnerTargetsData;
            setData = setSalesPartnerTargetsData;
            formFieldName = 'salesPartnerTargets';
            newRow = { key: `SPT${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, itemGroup: '', fiscalYear: '', targetQty: 0, targetAmount: 0, targetDistribution: 0 };
        }

        const updatedData = [...currentData, newRow];
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.success(`New row added to ${type}!`);
    };

    const handleSaveInlineEdit = (type: 'salesPartnerTargets') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                let currentData: any[] = [];
                let setData: React.Dispatch<React.SetStateAction<any[]>>;
                let formFieldName: string;

                if (type === 'salesPartnerTargets') { currentData = salesPartnerTargetsData; setData = setSalesPartnerTargetsData; formFieldName = 'salesPartnerTargets'; }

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

    const handleRemoveRow = (type: 'salesPartnerTargets') => (indexToRemove: number) => {
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'salesPartnerTargets') { currentData = salesPartnerTargetsData; setData = setSalesPartnerTargetsData; formFieldName = 'salesPartnerTargets'; }

        const updatedData = currentData.filter((_, index) => index !== indexToRemove);
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.info(`Row removed from ${type}!`);
    };

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Sales Partner Information</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Sales Partner Name " name="salesPartnerName" inputPlaceholder="Enter Name" rules={[{ required: true, message: 'Sales Partner Name is required!' }]} />
                <InputBox label="Commission Rate " name="commissionRate" inputPlaceholder="Enter Rate" validateAsNumber={true} min={0} max={1} step={0.01} rules={[{ required: true, message: 'Commission Rate is required!' }]} />
                <SelectBox keyField='value' valueField='label' label="Partner Type" name="partnerType" selectOptions={commonOptions.filter(opt => ['Referral', 'Channel', 'Distributor'].includes(opt.label))} selectPlaceholder="Select Type" />
                <SelectBox keyField='value' valueField='label' label="Territory " name="territory" selectOptions={commonOptions.filter(opt => ['North America', 'Europe', 'Asia'].includes(opt.label))} selectPlaceholder="Select Territory" rules={[{ required: true, message: 'Territory is required!' }]} />
            </div>

            <Title level={4} className="mt-8 mb-4">Sales Partner Target</Title>
            <CommonTableComponent
                columns={SalesPartnerTargetColumns(handleRemoveRow('salesPartnerTargets'))}
                data={salesPartnerTargetsData}
                allowInlineEdit
                allowRowSelect={true}
                onSaveInlineEdit={handleSaveInlineEdit('salesPartnerTargets')}
            // pagination={false}
            // rowKey="key"
            />
            <Button type="dashed" onClick={() => handleAddRow('salesPartnerTargets')} icon={<PlusOutlined />} className="mt-4">
                Add Row
            </Button>

            <Title level={4} className="mt-8 mb-4">Website</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Form.Item name="showInWebsite" valuePropName="checked">
                    <Checkbox>Show in Website</Checkbox>
                </Form.Item>
                <InputBox label="Referral Code" name="referralCode" inputPlaceholder="To track Inbound purchase" />
            </div>
        </div>
    );
};

export default SalesPartnerDetailsForm;
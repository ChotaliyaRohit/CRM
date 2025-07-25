// src/component/forms/dealer/DealerSalesTeamForm.tsx
import React, { useState, useEffect } from 'react';
import { Typography, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { commonOptions } from '@/utils/constant';
import { PlusOutlined } from '@ant-design/icons';
import { DUMMY_DEALER_SALES_TEAM } from '@/dummyData';
import { DealerSalesTeamColumns } from '@/component/columns/crm-selling/DealerSalesTeamColumns';

const { Title } = Typography;

interface DealerSalesTeamFormProps {
    form: any; // Ant Design form instance
    initialTableData?: {
        salesTeam?: any[];
    };
    setInitialTableData?: {
        setSalesTeam?: React.Dispatch<React.SetStateAction<any[]>>;
    };
}

const DealerSalesTeamForm: React.FC<DealerSalesTeamFormProps> = ({ form, initialTableData, setInitialTableData }) => {
    const [salesTeamData, setSalesTeamData] = useState<any[]>(initialTableData?.salesTeam || DUMMY_DEALER_SALES_TEAM);

    useEffect(() => {
        if (initialTableData?.salesTeam) setSalesTeamData(initialTableData.salesTeam);
    }, [initialTableData]);

    useEffect(() => {
        form.setFieldsValue({
            salesTeam: salesTeamData,
        });
    }, [salesTeamData, form]);

    const handleAddRow = (type: 'salesTeam') => {
        let newRow: any = {};
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'salesTeam') {
            currentData = salesTeamData;
            setData = setSalesTeamData;
            formFieldName = 'salesTeam';
            newRow = { key: `DST${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, salesPerson: '', contribution: 0, netTotal: 0, commissionRate: 0, incentives: 0 };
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

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Sales Team</Title>
            <CommonTableComponent
                columns={DealerSalesTeamColumns(handleRemoveRow('salesTeam'))}
                data={salesTeamData}
                allowInlineEdit
                onSaveInlineEdit={handleSaveInlineEdit('salesTeam')}
            // pagination={false}
            // rowKey="key"
            />
            <Button type="dashed" onClick={() => handleAddRow('salesTeam')} icon={<PlusOutlined />} >
                Add Row
            </Button>

            <Title level={4} className="mt-8 mb-4">Sales Partner</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox keyField='value' valueField='label' label="Sales Partner" name="salesPartner" selectOptions={commonOptions.filter(opt => ['Dealer Partner A', 'Dealer Partner B'].includes(opt.label))} selectPlaceholder="Select Partner" />
                <InputBox label="Commission Rate" name="commissionRate" inputPlaceholder="Enter Commission Rate" type="number" validateAsNumber={true} min={0} max={1} step={0.01} />
            </div>
        </div>
    );
};

export default DealerSalesTeamForm;
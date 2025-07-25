// src/component/forms/dealer/DealerPortalUsersForm.tsx
import React, { useState, useEffect } from 'react';
import { Typography, Button, message } from 'antd/es';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { PlusOutlined } from '@ant-design/icons';
import { DUMMY_DEALER_PORTAL_USERS } from '@/dummyData';
import { DealerPortalUserColumns } from '@/component/columns/crm-selling/DealerPortalUserColumns';

const { Title } = Typography;

interface DealerPortalUsersFormProps {
    form: any; // Ant Design form instance
    initialTableData?: {
        portalUsers?: any[];
    };
    setInitialTableData?: {
        setPortalUsers?: React.Dispatch<React.SetStateAction<any[]>>;
    };
}

const DealerPortalUsersForm: React.FC<DealerPortalUsersFormProps> = ({ form, initialTableData, setInitialTableData }) => {
    const [portalUsersData, setPortalUsersData] = useState<any[]>(initialTableData?.portalUsers || DUMMY_DEALER_PORTAL_USERS);

    useEffect(() => {
        if (initialTableData?.portalUsers) setPortalUsersData(initialTableData.portalUsers);
    }, [initialTableData]);

    useEffect(() => {
        form.setFieldsValue({
            portalUsers: portalUsersData,
        });
    }, [portalUsersData, form]);

    const handleAddRow = (type: 'portalUsers') => {
        let newRow: any = {};
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'portalUsers') {
            currentData = portalUsersData;
            setData = setPortalUsersData;
            formFieldName = 'portalUsers';
            newRow = { key: `DPU${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, user: '' };
        }

        const updatedData = [...currentData, newRow];
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.success(`New row added to ${type}!`);
    };

    const handleSaveInlineEdit = (type: 'portalUsers') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                let currentData: any[] = [];
                let setData: React.Dispatch<React.SetStateAction<any[]>>;
                let formFieldName: string;

                if (type === 'portalUsers') { currentData = portalUsersData; setData = setPortalUsersData; formFieldName = 'portalUsers'; }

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

    const handleRemoveRow = (type: 'portalUsers') => (indexToRemove: number) => {
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'portalUsers') { currentData = portalUsersData; setData = setPortalUsersData; formFieldName = 'portalUsers'; }

        const updatedData = currentData.filter((_, index) => index !== indexToRemove);
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.info(`Row removed from ${type}!`);
    };

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Dealer Portal Users</Title>
            <CommonTableComponent
                columns={DealerPortalUserColumns(handleRemoveRow('portalUsers'))}
                data={portalUsersData}
                allowInlineEdit
                onSaveInlineEdit={handleSaveInlineEdit('portalUsers')}
            // pagination={false}
            // rowKey="key"
            />
            <Button type="dashed" onClick={() => handleAddRow('portalUsers')} icon={<PlusOutlined />} >
                Add Row
            </Button>
        </div>
    );
};

export default DealerPortalUsersForm;
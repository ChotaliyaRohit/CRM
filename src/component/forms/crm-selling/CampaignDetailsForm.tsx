// src/component/forms/CampaignDetailsForm.tsx
import React, { useState } from 'react';
import { Typography, Skeleton, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

import { DUMMY_CAMPAIGN_SCHEDULES } from '@/dummyData';
import { CampaignScheduleColumns } from '@/component/columns/crm-selling/CampaignScheduleColumn';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';

const { Title } = Typography;

interface CampaignDetailsFormProps {
    form: any; // Ant Design form instance
}
const CampaignDetailsForm: React.FC<CampaignDetailsFormProps> = ({ form }) => {
    const [campaignScheduleData, setCampaignScheduleData] = useState<any[]>(DUMMY_CAMPAIGN_SCHEDULES);
    const [selectedKeys, setSelectedKeys] = useState<Record<string, React.Key[]>>({
        campaignSchedules: [],
    });

    const handleRowSelect = (type: 'campaignSchedules') => (keys: React.Key[]) => {
        setSelectedKeys(prev => ({ ...prev, [type]: keys }));
    };

    const handleAddRow = (type: 'campaignSchedules') => {
        if (type === 'campaignSchedules') {
            const newRow = {
                key: `${campaignScheduleData.length + 1}`,
                no: campaignScheduleData.length + 1,
                emailTemplate: '',
                sendAfterDays: 0,
            };
            const updated = [...campaignScheduleData, newRow];
            setCampaignScheduleData(updated);
            form.setFieldsValue({ campaignSchedules: updated });
        }
    };

    const handleSaveScheduleInlineEdit = (type: 'campaignSchedules') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                setCampaignScheduleData(prev =>
                    prev.map(row => (row.key === updatedRecord.key ? updatedRecord : row))
                );
                form.setFieldsValue({
                    campaignSchedules: campaignScheduleData.map(row =>
                        row.key === updatedRecord.key ? updatedRecord : row
                    ),
                });
                message.success(`Schedule row ${updatedRecord.no} saved successfully!`);
                resolve();
            }, 300);
        });
    };

    return (
        <div className="p-4">
            {/* Campaign Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Campaign Name"
                        name="campaignName"
                        inputPlaceholder="Enter Campaign Name"
                        rules={[{ required: true, message: 'Campaign Name is required!' }]}
                        max={100}
                    />
                </Skeleton>
            </div>

            {/* Campaign Schedules */}
            <Title level={4} className="mt-4 mb-4">Campaign Schedules</Title>
            <CommonTableComponent
                columns={CampaignScheduleColumns()}
                data={campaignScheduleData}
                allowInlineEdit
                onSaveInlineEdit={handleSaveScheduleInlineEdit('campaignSchedules')}
                allowRowSelect
                onRowSelect={handleRowSelect('campaignSchedules')}
                selectedRowKeys={selectedKeys.campaignSchedules}
            />
            <Button type="dashed" onClick={() => handleAddRow('campaignSchedules')} className="mt-2">
                Add Row
            </Button>

            {/* Description */}
            <Title level={4} className="mt-4 mb-4">Description</Title>
            <div className="grid grid-cols-1 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        isTextArea
                        label="Description"
                        name="description"
                        inputPlaceholder="Enter campaign description"
                        rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        validateAsNumber={false}
                        validateAsString={false}
                        max={1000}
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default CampaignDetailsForm;
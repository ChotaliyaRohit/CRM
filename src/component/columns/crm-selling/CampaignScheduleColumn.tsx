// src/component/columns/CampaignScheduleColumns.tsx
import { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input'; // Assuming InputBox is used for editing
import SelectBox from '@/component/commons/selectbox/selectbox'; // Assuming SelectBox is used for editing
import { commonOptions } from '@/utils/constant'; // For Email Template options

interface CampaignScheduleDataType {
    key: string;
    no: number;
    emailTemplate: string;
    sendAfterDays: number;
}

export const CampaignScheduleColumns = (formListRemove?: (index: number | number[]) => void): ColumnsType<CampaignScheduleDataType> => {
    const columns: any = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 60,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Email Template ',
            dataIndex: 'emailTemplate',
            key: 'emailTemplate',
            editable: true, // Make this column editable
            inputComponent: SelectBox, // Use SelectBox for editing
            inputProps: {
                selectOptions: commonOptions.filter(opt => ['Welcome Email', 'Follow-up Email', 'Discount Offer', 'Promotion'].includes(opt.label)),
                selectPlaceholder: "Select Template",
                rules: [{ required: true, message: 'Email Template is required' }],
            },
        },
        {
            title: 'Send After (days) ',
            dataIndex: 'sendAfterDays',
            key: 'sendAfterDays',
            editable: true, // Make this column editable
            inputComponent: InputBox, // Use InputBox for editing
            inputProps: {
                inputPlaceholder: "Enter days",
                type: 'number',
                min: 0,
                rules: [{ required: true, message: 'Days are required' }, { type: 'number', min: 0, message: 'Must be a positive number' }],
            },
        },

    ];

    return columns;
};
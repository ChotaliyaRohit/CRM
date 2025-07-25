// src/component/columns/DealerPortalUserColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input';
import { MinusCircleOutlined } from '@ant-design/icons';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming commonOptions contains user names

interface DealerPortalUserDataType {
    key: string;
    no: number;
    user: string; // User ID or Email
}

export const DealerPortalUserColumns = (onRemoveRow: (index: number) => void): ColumnsType<DealerPortalUserDataType> => {
    const columns: any = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 60,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'User *',
            dataIndex: 'user',
            key: 'user',
            editable: true,
            inputComponent: SelectBox, // Assuming a select box for user
            inputProps: {
                selectOptions: commonOptions.filter(opt => ['dealeruser1@example.com', 'dealeruser2@example.com', 'manager@example.com'].includes(opt.label)),
                selectPlaceholder: "Select User",
                rules: [{ required: true, message: 'User is required!' }],
            },
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: DealerPortalUserDataType, index: number) => (
                <MinusCircleOutlined
                    onClick={() => onRemoveRow(index)}
                    className="cursor-pointer text-red-500 hover:text-red-700"
                />
            ),
            width: 80,
        },
    ];

    return columns;
};
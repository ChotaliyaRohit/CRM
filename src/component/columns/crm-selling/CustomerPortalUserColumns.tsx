// src/component/columns/CustomerPortalUserColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input';
import { MinusCircleOutlined } from '@ant-design/icons';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming commonOptions contains user names

interface CustomerPortalUserDataType {
    key: string;
    no: number;
    user: string; // User ID or Email
}

export const CustomerPortalUserColumns = (onRemoveRow?: (index: number) => void): any => {
    const columns: any = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 60,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'User ',
            dataIndex: 'user',
            key: 'user',
            editable: true,
            inputComponent: SelectBox, // Assuming a select box for user
            inputProps: {
                selectOptions: commonOptions.filter(opt => ['portaluser1@example.com', 'portaluser2@example.com', 'admin@example.com'].includes(opt.label)),
                selectPlaceholder: "Select User",
                rules: [{ required: true, message: 'User is required' }],
            },
        },

    ];

    return columns;
};
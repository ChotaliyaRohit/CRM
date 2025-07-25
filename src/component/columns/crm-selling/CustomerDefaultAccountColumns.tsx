// src/component/columns/CustomerDefaultAccountColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { MinusCircleOutlined } from '@ant-design/icons';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions, leadStatusOptions } from '@/utils/constant'; // Assuming commonOptions contains account types

interface CustomerDefaultAccountDataType {
    key: string;
    no: number;
    company: string;
    defaultAccount: string;
}

export const CustomerDefaultAccountColumns = (onRemoveRow: (index: number) => void): ColumnsType<CustomerDefaultAccountDataType> => {
    const columns: any = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 60,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Company',
            dataIndex: 'company',
            key: 'company',
            editable: true,
            inputComponent: SelectBox,
            inputProps: {
                keyField: 'value',    // Ensure keyField and valueField match your options structure
                valueField: 'label',
                selectOptions: leadStatusOptions, // Pass the options
                selectPlaceholder: "Select Company",
                rules: [{ required: true, message: 'Company is required' }],
            },
        },
        {
            title: 'Default Account',
            dataIndex: 'defaultAccount',
            key: 'defaultAccount',
            editable: true,
            inputComponent: SelectBox, // Assuming a select box for account
            inputProps: {
                selectOptions: commonOptions.filter(opt => ['Sales - Default', 'Services - Default', 'General - Default'].includes(opt.label)),
                selectPlaceholder: "Select Account",
                rules: [{ required: true, message: 'Default Account is required' }],
            },
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: CustomerDefaultAccountDataType, index: number) => (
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
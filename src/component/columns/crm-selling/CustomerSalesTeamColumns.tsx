// src/component/columns/CustomerSalesTeamColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input';
import { MinusCircleOutlined } from '@ant-design/icons';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming commonOptions contains sales person names

interface CustomerSalesTeamDataType {
    key: string;
    no: number;
    salesPerson: string;
    contribution: number; // Percentage
    netTotal: number;
    commissionRate: number; // Percentage
    incentives: number;
}

export const CustomerSalesTeamColumns = (onRemoveRow: (index: number) => void): ColumnsType<CustomerSalesTeamDataType> => {
    const columns: any = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 60,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Sales Person ',
            dataIndex: 'salesPerson',
            key: 'salesPerson',
            editable: true,
            inputComponent: SelectBox, // Assuming a select box for sales person
            inputProps: {
                selectOptions: commonOptions.filter(opt => ['John Doe', 'Jane Smith', 'Peter Jones'].includes(opt.label)),
                selectPlaceholder: "Select Sales Person",
                rules: [{ required: true, message: 'Sales Person is required' }],
            },
        },
        {
            title: 'Contribution (%)',
            dataIndex: 'contribution',
            key: 'contribution',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter %",
                type: 'number',
                validateAsNumber: true,
                min: 0,
                max: 1, // Max 1.0 for percentage, adjust if expecting 0-100
                step: 0.01,
                rules: [{ type: 'number', min: 0, max: 1, message: 'Must be between 0 and 1' }],
            },
            render: (text: number) => `${(text * 100).toFixed(2)}%`, // Display as percentage
        },
        {
            title: 'Contribution to Net Total',
            dataIndex: 'netTotal',
            key: 'netTotal',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Net Total",
                type: 'number',
                validateAsNumber: true,
                min: 0,
                rules: [{ type: 'number', min: 0, message: 'Must be a positive number' }],
            },
            render: (text: number) => `Rs. ${text.toFixed(2)}`, // Display as currency
        },
        {
            title: 'Commission Rate',
            dataIndex: 'commissionRate',
            key: 'commissionRate',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Rate",
                type: 'number',
                validateAsNumber: true,
                min: 0,
                max: 1,
                step: 0.01,
                rules: [{ type: 'number', min: 0, max: 1, message: 'Must be between 0 and 1' }],
            },
            render: (text: number) => `${(text * 100).toFixed(2)}%`,
        },
        {
            title: 'Incentives',
            dataIndex: 'incentives',
            key: 'incentives',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Incentives",
                type: 'number',
                validateAsNumber: true,
                min: 0,
                rules: [{ type: 'number', min: 0, message: 'Must be a positive number' }],
            },
            render: (text: number) => `Rs. ${text.toFixed(2)}`,
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: CustomerSalesTeamDataType, index: number) => (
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
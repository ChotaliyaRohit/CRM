// src/component/columns/TerritoryTargetColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { MinusCircleOutlined } from '@ant-design/icons';
import { commonOptions } from '@/utils/constant'; // Assuming item group and fiscal year options

interface TerritoryTargetDataType {
    key: string;
    no: number;
    itemGroup: string;
    fiscalYear: string; // Or number
    targetQty: number;
    targetAmount: number;
    targetDistribution: number; // Percentage
}

export const TerritoryTargetColumns = (onRemoveRow: (index: number) => void): ColumnsType<TerritoryTargetDataType> => {
    const columns: ColumnsType<TerritoryTargetDataType> = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 60,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Item Group',
            dataIndex: 'itemGroup',
            key: 'itemGroup',
            editable: true,
            inputComponent: SelectBox,
            inputProps: {
                selectOptions: commonOptions.filter(opt => ['Electronics', 'Home Appliances', 'Furniture', 'Services'].includes(opt.label)),
                selectPlaceholder: "Select Item Group",
            },
        },
        {
            title: 'Fiscal Year *',
            dataIndex: 'fiscalYear',
            key: 'fiscalYear',
            editable: true,
            inputComponent: SelectBox,
            inputProps: {
                selectOptions: commonOptions.filter(opt => ['2023', '2024', '2025'].includes(opt.label)),
                selectPlaceholder: "Select Fiscal Year",
                rules: [{ required: true, message: 'Fiscal Year is required' }],
            },
        },
        {
            title: 'Target Qty',
            dataIndex: 'targetQty',
            key: 'targetQty',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Target Qty",
                type: 'number',
                validateAsNumber: true,
                min: 0,
            },
        },
        {
            title: 'Target Amount',
            dataIndex: 'targetAmount',
            key: 'targetAmount',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Target Amount",
                type: 'number',
                validateAsNumber: true,
                min: 0,
            },
            render: (text: number) => `Rs. ${text.toFixed(2)}`,
        },
        {
            title: 'Target Distribution *',
            dataIndex: 'targetDistribution',
            key: 'targetDistribution',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Distribution",
                type: 'number',
                validateAsNumber: true,
                min: 0,
                max: 1,
                step: 0.01,
                rules: [{ required: true, type: 'number', min: 0, max: 1, message: 'Distribution must be between 0 and 1' }],
            },
            render: (text: number) => `${(text * 100).toFixed(2)}%`,
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: TerritoryTargetDataType, index: number) => (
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
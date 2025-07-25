// src/component/columns/QuotationSalesTaxesAndChargesColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { MinusCircleOutlined } from '@ant-design/icons';
import { commonOptions } from '@/utils/constant'; // For dropdown options

interface QuotationSalesTaxesAndChargesDataType {
    key: string;
    no: number;
    type: string;
    accountHead: string;
    taxRate: number;
    amount: number;
    total: number;
}

export const QuotationSalesTaxesAndChargesColumns = (onRemoveRow: (index: number) => void): ColumnsType<QuotationSalesTaxesAndChargesDataType> => {
    const columns: any = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 60,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Type',
            dataIndex: 'type',
            key: 'type',
            editable: true,
            inputComponent: SelectBox,
            inputProps: {
                selectOptions: commonOptions.filter(opt => ['Sales Tax', 'VAT', 'Service Tax'].includes(opt.label)),
                selectPlaceholder: "Select Type",
                rules: [{ required: true, message: 'Type is required' }],
            },
        },
        {
            title: 'Account Head ',
            dataIndex: 'accountHead',
            key: 'accountHead',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Account Head",
                rules: [{ required: true, message: 'Account Head is required' }],
            },
        },
        {
            title: 'Tax Rate ',
            dataIndex: 'taxRate',
            key: 'taxRate',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Rate",
                type: 'number',
                validateAsNumber: true,
                min: 0,
                step: 0.01,
                rules: [{ required: true, type: 'number', min: 0, message: 'Tax Rate must be positive' }],
            },
        },
        {
            title: 'Amount(INR) ',
            dataIndex: 'amount',
            key: 'amount',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Amount",
                type: 'number',
                validateAsNumber: true,
                min: 0,
                rules: [{ required: true, type: 'number', min: 0, message: 'Amount must be positive' }],
            },
        },
        {
            title: 'Total (INR) ',
            dataIndex: 'total',
            key: 'total',
            editable: true, // Though usually calculated, can be edited
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Calculated Total",
                type: 'number',
                validateAsNumber: true,
                disabled: true, // Typically calculated
                rules: [{ required: true, type: 'number', min: 0, message: 'Total must be positive' }],
            },
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: QuotationSalesTaxesAndChargesDataType, index: number) => (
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
// src/component/columns/SalesOrderProductColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input';
import { MinusCircleOutlined } from '@ant-design/icons';

interface SalesOrderProductDataType {
    key: string;
    no: number;
    itemCode: string;
    deliveryDate: string; // Or Date
    quantity: number;
    rate: number;
    amount: number;
}

export const SalesOrderProductColumns = (onRemoveRow: (index: number) => void): ColumnsType<SalesOrderProductDataType> => {
    const columns: any = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 60,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Item Code ',
            dataIndex: 'itemCode',
            key: 'itemCode',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Item Code",
                rules: [{ required: true, message: 'Item Code is required' }],
            },
        },
        {
            title: 'Delivery Date',
            dataIndex: 'deliveryDate',
            key: 'deliveryDate',
            editable: true,
            // inputComponent: DatePickerInput,
            inputProps: {
                // No required rule shown in image, but can add if needed.
            },
            render: (date: string) => date,
        },
        {
            title: 'Quantity ',
            dataIndex: 'quantity',
            key: 'quantity',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Quantity",
                type: 'number',
                validateAsNumber: true,
                min: 0,
                rules: [{ required: true, type: 'number', min: 0, message: 'Quantity must be a positive number' }],
            },
        },
        {
            title: 'Rate(INR) ',
            dataIndex: 'rate',
            key: 'rate',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Rate",
                type: 'number',
                validateAsNumber: true,
                min: 0,
                rules: [{ required: true, type: 'number', min: 0, message: 'Rate must be a positive number' }],
            },
        },
        {
            title: 'Amount(INR) ',
            dataIndex: 'amount',
            key: 'amount',
            editable: true, // Though usually calculated, can be edited
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Calculated Amount",
                type: 'number',
                validateAsNumber: true,
                disabled: true, // Typically calculated
                rules: [{ required: true, type: 'number', min: 0, message: 'Amount must be a positive number' }],
            },
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: SalesOrderProductDataType, index: number) => (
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
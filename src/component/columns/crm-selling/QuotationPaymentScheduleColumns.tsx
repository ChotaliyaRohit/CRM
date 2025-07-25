// src/component/columns/QuotationPaymentScheduleColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { MinusCircleOutlined } from '@ant-design/icons';
import { commonOptions } from '@/utils/constant'; // For dropdown options

interface QuotationPaymentScheduleDataType {
    key: string;
    no: number;
    paymentTerm: string;
    description: string;
    dueDate: string; // Or Date
    invoicePortion: number;
    paymentAmount: number;
}

export const QuotationPaymentScheduleColumns = (onRemoveRow: (index: number) => void): ColumnsType<QuotationPaymentScheduleDataType> => {
    const columns: any = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 60,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Payment Term',
            dataIndex: 'paymentTerm',
            key: 'paymentTerm',
            editable: true,
            inputComponent: SelectBox,
            inputProps: {
                selectOptions: commonOptions.filter(opt => ['Advance', 'Milestone', 'Completion'].includes(opt.label)),
                selectPlaceholder: "Select Term",
                rules: [{ required: true, message: 'Payment Term is required' }],
            },
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Description",
            },
        },
        {
            title: 'Due Date ',
            dataIndex: 'dueDate',
            key: 'dueDate',
            editable: true,
            // inputComponent: DatePickerInput, // Use your DatePickerInput component
            inputProps: {
                rules: [{ required: true, message: 'Due Date is required' }],
            },
            render: (date: string) => date, // Render date as string for display
        },
        {
            title: 'Invoice Portion',
            dataIndex: 'invoicePortion',
            key: 'invoicePortion',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Portion (e.g., 0.50)",
                type: 'number',
                validateAsNumber: true,
                min: 0,
                max: 1,
                step: 0.01,
                rules: [{ type: 'number', min: 0, max: 1, message: 'Portion must be between 0 and 1' }],
            },
        },
        {
            title: 'Payment Amount ',
            dataIndex: 'paymentAmount',
            key: 'paymentAmount',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Amount",
                type: 'number',
                validateAsNumber: true,
                min: 0,
                rules: [{ required: true, type: 'number', min: 0, message: 'Payment Amount must be positive' }],
            },
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: QuotationPaymentScheduleDataType, index: number) => (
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
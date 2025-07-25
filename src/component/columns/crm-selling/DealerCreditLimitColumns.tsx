// src/component/columns/DealerCreditLimitColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input';
import { Checkbox } from 'antd/es';
import { MinusCircleOutlined } from '@ant-design/icons';

interface DealerCreditLimitDataType {
    key: string;
    no: number;
    company: string;
    creditLimit: number;
    bypassCreditLimitCheck: boolean;
    disabled?: boolean;
}

export const DealerCreditLimitColumns = (onRemoveRow: (index: number) => void, disabled?: boolean): ColumnsType<DealerCreditLimitDataType> => {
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
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Company",
                rules: [{ required: true, message: 'Company is required' }],
            },
        },
        {
            title: 'Credit Limit',
            dataIndex: 'creditLimit',
            key: 'creditLimit',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Credit Limit",
                type: 'number',
                validateAsNumber: true,
                rules: [{ type: 'number', min: 0, message: 'Must be a positive number' }],
            },
        },
        {
            title: 'Bypass Credit Limit Check at Sales Order',
            dataIndex: 'bypassCreditLimitCheck',
            key: 'bypassCreditLimitCheck',
            editable: true,
            inputComponent: Checkbox,
            inputProps: {
                valuePropName: 'checked',
            },
            render: (checked: boolean) => <Checkbox checked={checked} disabled />,
        },
        // !disabled && {
        //     title: 'Action',
        //     key: 'action',
        //     render: (_: any, record: DealerCreditLimitDataType, index: number) => (
        //         <MinusCircleOutlined
        //             onClick={() => onRemoveRow(index)}
        //             className="cursor-pointer text-red-500 hover:text-red-700"
        //         />
        //     ),
        //     width: 80,
        // },
    ];

    return columns;
};
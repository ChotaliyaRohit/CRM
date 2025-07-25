// src/component/columns/CustomerGroupCreditLimitColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input';
import { Checkbox } from 'antd/es';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming options for company

interface CustomerGroupCreditLimitDataType {
    key: string;
    no: number;
    company: string;
    creditLimit: number;
    bypassCreditLimitCheck: boolean;
}

export const CustomerGroupCreditLimitColumns = (onRemoveRow: (index: number) => void): ColumnsType<CustomerGroupCreditLimitDataType> => {
    const columns: ColumnsType<CustomerGroupCreditLimitDataType> = [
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
            inputComponent: SelectBox, // Assuming company is a selectable field
            inputProps: {
                selectOptions: commonOptions.filter(opt => ['Company A', 'Company B', 'Company C'].includes(opt.label)),
                selectPlaceholder: "Select Company",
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
        // {
        //     title: 'Action',
        //     key: 'action',
        //     render: (_: any, record: CustomerGroupCreditLimitDataType, index: number) => (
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
// src/component/columns/CustomerCreditLimitColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input';
import { Checkbox } from 'antd/es';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { leadStatusOptions } from '@/utils/constant';

interface CustomerCreditLimitDataType {
    key: string;
    no: number;
    company: string;
    creditLimit: number;
    bypassCreditLimitCheck: boolean;
}

export const CustomerCreditLimitColumns = (onRemoveRow: (index: number) => void): ColumnsType<CustomerCreditLimitDataType> => {
    const columns: any = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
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

    ];

    return columns;
};
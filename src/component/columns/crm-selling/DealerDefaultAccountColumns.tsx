// src/component/columns/DealerDefaultAccountColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import InputBox from '@/component/commons/commonInput/Input';
import { MinusCircleOutlined } from '@ant-design/icons';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming commonOptions contains account types

interface DealerDefaultAccountDataType {
    key: string;
    no: number;
    company: string;
    defaultAccount: string;
}

export const DealerDefaultAccountColumns = (onRemoveRow: (index: number) => void, disabled?: boolean): ColumnsType<DealerDefaultAccountDataType> => {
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
            title: 'Default Account',
            dataIndex: 'defaultAccount',
            key: 'defaultAccount',
            editable: true,
            inputComponent: SelectBox, // Assuming a select box for account
            inputProps: {
                selectOptions: commonOptions.filter(opt => ['Dealer - Sales Default', 'Dealer - Service Default', 'General - Default'].includes(opt.label)),
                selectPlaceholder: "Select Account",
                rules: [{ required: true, message: 'Default Account is required' }],
            },
        },
        // (!disabled && {
        //     title: 'Action',
        //     key: 'action',
        //     render: (_: any, record: DealerDefaultAccountDataType, index: number) => (
        //         <MinusCircleOutlined
        //             onClick={() => onRemoveRow(index)}
        //             className="cursor-pointer text-red-500 hover:text-red-700"
        //         />
        //     ),
        //     width: 80,
        // })
        // {
        //     title: 'Action',
        //     key: 'action',
        //     render: (_: any, record: DealerDefaultAccountDataType, index: number) => (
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
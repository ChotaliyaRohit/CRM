// src/component/columns/CustomerColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { COMMON_TEXTS } from '@/utils/enums';
import { useDispatch, useSelector } from 'react-redux';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons';
import { Flex, Button, Checkbox, message } from 'antd/es';
import { HeartOutlined } from '@ant-design/icons';
import InputBox from '@/component/commons/commonInput/Input';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { useRouter } from 'next/navigation';

interface CustomerDataType {
    key: string;
    id: string;
    customerName: string;
    customerGroup: string;
    territory: string;
    lastUpdated: string;
}

export const CustomerColumns = () => {
    const { eventType, currentModule } = useSelector((state: any) => state.reduxData);
    const router = useRouter();
    const dispatch = useDispatch();

    const handleClick = (id: any, eventType: string) => {
        console.log(id, 'id', eventType);

        if (eventType === COMMON_TEXTS.DELETE) {
            dispatch(
                reduxSliceData({ key: 'deleteModalId', data: id })
            );
            dispatch(addOpenModal('deleteModal'));
        } else if (eventType == COMMON_TEXTS.LIKE) {
            message.info(`${id} liked successfully!`);

        } else {
            router.push(`/${currentModule}/${eventType}/${id}`);
            dispatch(reduxSliceData({ key: 'eventType', data: eventType }));
            dispatch(reduxSliceData({ key: 'eventId', data: id }));
        }
    };
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);
    const columns: ColumnsType<CustomerDataType> = [
        {
            title: '', // Checkbox column
            dataIndex: 'checkbox',
            key: 'checkbox',
            width: 50,
            render: () => <Checkbox />,
        },
        {
            title: 'Customer ID',
            dataIndex: 'id',
            key: 'id',
            sorter: {
                compare: commonSorter('id'),
                multiple: 1
            },
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            sorter: {
                compare: commonSorter('name'),
                multiple: 1
            },
            ellipsis: true,
        },
        {
            title: 'Annual Revenue',
            dataIndex: 'annualRevenue',
            key: 'annualRevenue',
            sorter: {
                compare: commonSorter('annualRevenue'),
                multiple: 1
            },
        },
        {
            title: 'Fax',
            dataIndex: 'fax',
            key: 'fax',
            sorter: {
                compare: commonSorter('fax'),
                multiple: 1
            },
        },
        {
            title: 'No. of Employees',
            dataIndex: 'numberOfEmployees',
            key: 'numberOfEmployees',
            sorter: {
                compare: commonSorter('numberOfEmployees'),
                multiple: 1
            },
        },
        {
            title: 'Industry',
            dataIndex: 'industry',
            key: 'industry',
            sorter: {
                compare: commonSorter('industry'),
                multiple: 1
            },
        },
        {
            title: 'Market Segment',
            dataIndex: 'marketSegment',
            key: 'marketSegment',
            sorter: {
                compare: commonSorter('marketSegment'),
                multiple: 1
            },
        },
        {
            title: 'Customer Type',
            dataIndex: 'customerType',
            key: 'customerType',
        },
        {
            title: 'Color Code',
            dataIndex: 'colorCode',
            key: 'colorCode',
            render: (color: string) => <div style={{ width: 20, height: 20, backgroundColor: color }} />,
        },
        {
            title: 'Actions',
            dataIndex: 'actions',
            key: 'actions',
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        {canUpdate && <Button
                            title='Edit'
                            onClick={() => handleClick(record.key, COMMON_TEXTS.EDIT)}
                            className="btn-outline"
                        >
                            {editIcon}
                        </Button>}
                        {canDelete && <Button title='Delete' className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.DELETE)}> {dltIcon} </Button>
                        }
                    </Flex>
                );
            },
        },
    ];

    return columns;
};

export const CustomerCreditLimitColumns = (onSaveInlineEdit: (record: any) => Promise<void>) => [
    {
        title: 'No.',
        dataIndex: 'no',
        key: 'no',
        width: 60,
    },
    {
        title: 'Company',
        dataIndex: 'company',
        key: 'company',
        editable: true,
        render: (text: string) => <InputBox value={text} />, // Example for editable
        onSave: (record: any, value: string) => {
            record.company = value;
            return onSaveInlineEdit(record);
        },
    },
    {
        title: 'Credit Limit',
        dataIndex: 'creditLimit',
        key: 'creditLimit',
        editable: true,
        render: (text: string) => <InputBox value={text} />,
        onSave: (record: any, value: string) => {
            record.creditLimit = value;
            return onSaveInlineEdit(record);
        },
    },
    {
        title: 'Bypass Credit Limit Check at Sales Order',
        dataIndex: 'bypassCreditCheck',
        key: 'bypassCreditCheck',
        editable: true,
        render: (checked: boolean) => <Checkbox checked={checked} />,
        onSave: (record: any, value: boolean) => {
            record.bypassCreditCheck = value;
            return onSaveInlineEdit(record);
        },
    },

];

export const CustomerDefaultAccountsColumns = () => [
    {
        title: 'No.',
        dataIndex: 'no',
        key: 'no',
        width: 60,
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
        // render: (text: string) => (
        //     <Select defaultValue={text} style={{ width: '100%' }}>
        //         <Select.Option value="Account 1">Account 1</Select.Option>
        //         <Select.Option value="Account 2">Account 2</Select.Option>
        //     </Select>
        // ), // Example for Select
        // onSave: (record: any, value: string) => {
        //     record.defaultAccount = value;
        //     return onSaveInlineEdit(record);
        // },
    },

];
export const PortalUserColumns = (): any => [
    {
        title: 'No.',
        dataIndex: 'no',
        key: 'no',
        width: 80,
    },
    {
        title: 'User',
        dataIndex: 'user',
        key: 'user',
        editable: true,
        inputComponent: InputBox,
        inputProps: {
            inputPlaceholder: "Enter User",
            rules: [{ required: true, message: 'User is required' }],
        },
    },
];
// src/component/columns/ContactColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { Button, Checkbox, Flex, Tag } from 'antd/es'; // Assuming Ant Design Tag for status
import { useSelector } from 'react-redux';
import { COMMON_TEXTS } from '@/utils/enums';
import { rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon } from '@/utils/icons/icons';
import { commonOptions } from '@/utils/constant';
import InputBox from '../../commons/commonInput/Input';
import SelectBox from '../../commons/selectbox/selectbox';

interface ContactDataType {
    key: string;
    id: string;
    fullName: string;
    emailAddress: string;
    status: string;
    phone: string;
    // You might add other fields like 'lastUpdated' if needed
}

interface EmailDataType {
    key: string;
    email: string;
    isPrimary: boolean;
}

interface LinkDataType {
    key: string;
    linkDocumentType: string;
    linkName: string;
    linkTitle: string;
}

export const ContactColumns = ({ handleClick }: { handleClick: (id: any, eventType: string) => void }): ColumnsType<ContactDataType> => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);

    return [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            width: 100,
            fixed: 'left',
        },
        {
            title: 'Full Name',
            dataIndex: 'fullName',
            key: 'fullName',
            width: 200,
        },
        {
            title: 'Email Address',
            dataIndex: 'emailAddress',
            key: 'emailAddress',
            width: 250,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            width: 120,
            render: (status: string) => {
                let color = 'geekblue';
                if (status === 'Passive') {
                    color = 'volcano';
                } else if (status === 'Active') {
                    color = 'green';
                }
                return (
                    <Tag color={color} key={status}>
                        {status.toUpperCase()}
                    </Tag>
                );
            },
        },
        {
            title: 'Phone',
            dataIndex: 'phone',
            key: 'phone',
            width: 150,
        }, {
            title: 'Action',
            dataIndex: 'action',
            width: 150,
            fixed: 'right',
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        {/* <Button title="View" className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.VIEW)}>
                            {vieweyeIcon}
                        </Button> */}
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
                )
            },
        },
        // You can add more columns here if they become relevant
        // For example, a 'Last Updated' column, or an 'Actions' column for edit/delete
    ];

};
export const emailColumns = () => [
    {
        title: 'No.',
        dataIndex: 'no',
        key: 'no',
        width: 60,
        render: (_: any, record: EmailDataType, index: number) => index + 1,
    },
    {
        title: 'Email ID ',
        dataIndex: 'email',
        key: 'email',
        editable: true, // Make this column editable
        inputComponent: InputBox, // Use InputBox for editing
        inputProps: {
            inputPlaceholder: "Enter Email ID",
            rules: [{ required: true, message: 'Email is required' }, { type: 'email', message: 'Invalid email' }],
        },
        // The render function for display can be simple, or CommonTableComponent might handle it
        // if it differentiates between editable/display modes.
        // For now, if CommonTableComponent takes inputComponent, it should handle the rendering.
        // If not, you might need a custom render for display.
    },
    {
        title: 'Is Primary',
        dataIndex: 'isPrimary',
        key: 'isPrimary',
        editable: true, // Make this column editable
        inputComponent: Checkbox, // Use Checkbox for editing
        inputProps: {
            valuePropName: "checked", // Important for Checkbox to bind correctly
        },
        render: (checked: boolean) => <Checkbox checked={checked} disabled />, // Render for display
    },

];

// Columns for Reference Links nested table using CommonTableComponent pattern
export const linkColumns = (): any => [
    {
        title: 'No.',
        dataIndex: 'no',
        key: 'no',
        width: 60,
        render: (_: any, record: LinkDataType, index: number) => index + 1,
    },
    {
        title: 'Link Document Type ',
        dataIndex: 'linkDocumentType',
        key: 'linkDocumentType',
        editable: true,
        inputComponent: SelectBox,
        inputProps: {
            selectOptions: commonOptions.filter(opt => ['Standard Contract', 'Service Agreement', 'Quotation', 'Project', 'Sales Order', 'Purchase Order'].includes(opt.label)),
            selectPlaceholder: "Select Type",
            rules: [{ required: true, message: 'Type is required' }],
        },
    },
    {
        title: 'Link Name ',
        dataIndex: 'linkName',
        key: 'linkName',
        editable: true,
        inputComponent: InputBox,
        inputProps: {
            inputPlaceholder: "Enter Link Name",
            rules: [{ required: true, message: 'Link Name is required' }],
        },
    },
    {
        title: 'Link Title ',
        dataIndex: 'linkTitle',
        key: 'linkTitle',
        editable: true,
        inputComponent: InputBox,
        inputProps: {
            inputPlaceholder: "Enter Link Title",
            rules: [{ required: true, message: 'Link Title is required' }],
        },
    },

];
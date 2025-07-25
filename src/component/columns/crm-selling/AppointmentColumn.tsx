// src/component/columns/AppointmentColumn.tsx
import { COMMON_TEXTS } from '@/utils/enums';
import { commonSorter, formatDateTime, rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon } from '@/utils/icons/icons';
import { Button, Flex, Tag } from 'antd/es';
import { useSelector } from 'react-redux';
import React from 'react';
import InputBox from '@/component/commons/commonInput/Input';
import { ColumnsType } from 'antd/es/table';

interface AppointmentDataType {
    key: string;
    id: string;
    scheduledTime: string;
    status: string;
    customerName: string;
    appointmentWith: string;
    lastUpdated: string;
}
interface AttachmentDataType {
    key: string;
    no: number;
    attachmentName: string;
}
interface AudienceGroupDataType {
    key: string;
    no: number;
    emailGroup: string;
    totalSubscribers: number;
}

export const AppointmentColumns = ({ handleClick }: { handleClick: (id: any, eventType: string) => void }): ColumnsType<AppointmentDataType> => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);

    return [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            sorter: {
                compare: commonSorter('id'),
                multiple: 1
            }, width: 120,
        },
        {
            title: 'Scheduled Time',
            dataIndex: 'scheduledTime',
            key: 'scheduledTime',
            width: 180,
            sorter: {
                compare: commonSorter('scheduledTime'),
                multiple: 1
            }, render: (value: any) => value ? formatDateTime(value) : '-', // Format date and time
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            width: 120,
            render: (status: string) => {
                let color = 'geekblue';
                if (status === 'Completed') {
                    color = 'green';
                } else if (status === 'Cancelled') {
                    color = 'volcano';
                } else if (status === 'Rescheduled') {
                    color = 'orange';
                }
                return <Tag color={color}>{status.toUpperCase()}</Tag>;
            },
        },
        {
            title: 'Customer Name',
            dataIndex: 'customerName',
            key: 'customerName',
            width: 200,
            sorter: {
                compare: commonSorter('customerName'),
                multiple: 1
            }, ellipsis: true,
        },
        {
            title: 'Appointment With',
            dataIndex: 'appointmentWith',
            key: 'appointmentWith',
            width: 180,
        },
        {
            title: 'Last Updated',
            dataIndex: 'lastUpdated',
            key: 'lastUpdated',
            width: 180,
            render: (value: any) => value ? formatDateTime(value) : '-', // Format date and time
            sorter: {
                compare: commonSorter('lastUpdated'),
                multiple: 1
            },
        },
        {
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
                            onClick={() => handleClick(COMMON_TEXTS.EDIT, record)}
                            className="btn-outline"
                        >
                            {editIcon}
                        </Button>}
                        {canDelete && <Button title='Delete' className="btn-outline" onClick={() => handleClick(COMMON_TEXTS.DELETE, record)}> {dltIcon} </Button>
                        }
                    </Flex >
                )
            },
        },

    ]
}

export const AttachmentColumns = (): ColumnsType<AttachmentDataType> => {
    const columns: any = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 60,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Attachment ',
            dataIndex: 'attachmentName',
            key: 'attachmentName',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Attachment Name",
                rules: [{ required: true, message: 'Attachment name is required' }],
            },
        },

    ];

    return columns;
};
export const AudienceGroupColumns = (): ColumnsType<AudienceGroupDataType> => {
    const columns: any = [
        {
            title: 'No.',
            dataIndex: 'no',
            key: 'no',
            width: 60,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Email group ',
            dataIndex: 'emailGroup',
            key: 'emailGroup',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter Email Group",
                rules: [{ required: true, message: 'Email group is required' }],
            },
        },
        {
            title: 'Total Subscribers',
            dataIndex: 'totalSubscribers',
            key: 'totalSubscribers',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: "Enter count",
                type: 'number',
                min: 0,
                validateAsNumber: true,
                rules: [{ type: 'number', min: 0, message: 'Must be a positive number' }],
            },
        },

    ];

    return columns;
};
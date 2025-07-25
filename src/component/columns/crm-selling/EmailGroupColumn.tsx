// src/component/columns/GroupColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { COMMON_TEXTS } from '@/utils/enums';
import { useSelector } from 'react-redux';
import { commonSorter, formatDateTime, rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons';
import { Flex, Button } from 'antd/es';
import { HeartOutlined } from '@ant-design/icons';

interface GroupDataType {
    key: string;
    id: string;
    groupName: string;
    lastUpdated: string;
}

export const EmailGroupColumns = ({ handleClick }: { handleClick: (id: any, eventType: string) => void }): ColumnsType<GroupDataType> => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);

    const columns: ColumnsType<GroupDataType> = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            fixed: 'left',

            sorter: {
                compare: commonSorter('id'),
                multiple: 1
            }
        }, {
            title: 'Group Name',
            dataIndex: 'groupName',
            key: 'groupName',
            sorter: {
                compare: commonSorter('groupName'),
                multiple: 2
            }
        },
        {
            title: 'Email Group For',
            dataIndex: 'emailGroupFor',
            key: 'emailGroupFor',
            sorter: {
                compare: commonSorter('emailGroupFor'),
                multiple: 2,
            },
        },
        {
            title: 'Recipient',
            dataIndex: 'recipient',
            key: 'recipient',
            sorter: {
                compare: commonSorter('recipient'),
                multiple: 2
            }
        },

        {
            title: 'Start Date',
            dataIndex: 'startDate',
            key: 'startDate',
            render: (value: any) => value ? formatDateTime(value) : '-', // Format date and time

        },
        {
            title: 'Action',
            dataIndex: 'action',
            key: 'action',
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        <Button title="View" className="btn-outline" onClick={() => handleClick(COMMON_TEXTS.VIEW, record)}>
                            {vieweyeIcon}
                        </Button>

                        {canUpdate && <Button
                            title='Edit'
                            onClick={() => handleClick(COMMON_TEXTS.EDIT, record)}
                            className="btn-outline"
                        >
                            {editIcon}
                        </Button>}
                        {canDelete && <Button title='Delete' className="btn-outline" onClick={() => handleClick(COMMON_TEXTS.DELETE, record)}> {dltIcon} </Button>
                        }
                        <Button
                            title='Like'
                            onClick={() => handleClick(COMMON_TEXTS.LIKE, record)}
                            className="btn-outline"
                        >
                            <HeartOutlined />
                        </Button>
                    </Flex>
                );
            },
        },
    ];

    return columns;
};
// src/component/columns/CustomerGroupColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons';
import { Flex, Button, message, Checkbox } from 'antd/es';
import { HeartOutlined } from '@ant-design/icons';

interface CustomerGroupDataType {
    key: string;
    id: string;
    customerGroupName: string;
    parentCustomerGroup: string;
    isGroup: boolean;
    lastUpdated: string;
}

export const CustomerGroupColumns = (): ColumnsType<CustomerGroupDataType> => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { fieldPermissions, currentModule } = useSelector((state: any) => state.reduxData);

    const handleClick = (id: any, eventType: string) => {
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

    const columns: ColumnsType<CustomerGroupDataType> = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            width: 100,
            fixed: 'left',
            sorter: (a, b) => a.id.localeCompare(b.id),
        },
        {
            title: 'Customer Group Name',
            dataIndex: 'customerGroupName',
            key: 'customerGroupName',
            width: 250,
            sorter: {
                compare: commonSorter('customerGroupName'),
                multiple: 1
            },
            // sorter: (a, b) => a.customerGroupName.localeCompare(b.customerGroupName),
            ellipsis: true,
        },
        {
            title: 'Parent Customer Group',
            dataIndex: 'parentCustomerGroup',
            key: 'parentCustomerGroup',
            width: 200,
            sorter: {
                compare: commonSorter('parentCustomerGroup'),
                multiple: 1
            },
            // sorter: (a, b) => a.parentCustomerGroup.localeCompare(b.parentCustomerGroup),
            ellipsis: true,
        },
        {
            title: 'Is Group',
            dataIndex: 'isGroup',
            key: 'isGroup',
            width: 100,
            render: (isGroup: boolean) => <Checkbox checked={isGroup} disabled />,
        },
        {
            title: 'Last Updated On',
            dataIndex: 'lastUpdated',
            key: 'lastUpdated',
            width: 150,
        },
        {
            title: 'Action',
            dataIndex: 'action',
            key: 'action',
            width: 180,
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        <Button title="View" className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.VIEW)}>
                            {vieweyeIcon}
                        </Button>

                        {canUpdate && <Button
                            title='Edit'
                            onClick={() => handleClick(record.key, COMMON_TEXTS.EDIT)}
                            className="btn-outline"
                        >
                            {editIcon}
                        </Button>}
                        {canDelete && <Button title='Delete' className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.DELETE)}> {dltIcon} </Button>
                        }
                        <Button
                            title='Like'
                            onClick={() => handleClick(record.key, COMMON_TEXTS.LIKE)}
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
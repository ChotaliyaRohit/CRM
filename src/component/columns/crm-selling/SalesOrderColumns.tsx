// src/component/columns/SalesOrderColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons';
import { Flex, Button, message } from 'antd/es';
import { HeartOutlined } from '@ant-design/icons';

interface SalesOrderDataType {
    key: string;
    id: string;
    customer: string;
    customerName: string;
    date: string; // Or Date object if using DatePicker
    deliveryStatus: string;
    billingStatus: string;
    lastUpdated: string;
}

export const SalesOrderColumns = (): ColumnsType<SalesOrderDataType> => {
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

    const columns: ColumnsType<SalesOrderDataType> = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            width: 100,
            fixed: 'left', sorter: {
                compare: commonSorter('id'),
                multiple: 1
            },
        },
        {
            title: 'Customer',
            dataIndex: 'customer',
            key: 'customer',
            width: 150, sorter: {
                compare: commonSorter('customer'),
                multiple: 1
            },
        },
        {
            title: 'Customer Name',
            dataIndex: 'customerName',
            key: 'customerName',
            width: 200,
            ellipsis: true, sorter: {
                compare: commonSorter('customerName'),
                multiple: 1
            },
        },
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
            width: 120,
        },
        {
            title: 'Delivery Status',
            dataIndex: 'deliveryStatus',
            key: 'deliveryStatus',
            width: 150,
        },
        {
            title: 'Billing Status',
            dataIndex: 'billingStatus',
            key: 'billingStatus',
            width: 150,
        },
        {
            title: 'Last Updated',
            dataIndex: 'lastUpdated',
            key: 'lastUpdated',
            width: 120,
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
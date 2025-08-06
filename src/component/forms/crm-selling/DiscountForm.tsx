// src/component/columns/masters/DiscountColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons';
import { Flex, Button, message, Tag } from 'antd';
import { HeartOutlined } from '@ant-design/icons';

interface DiscountDataType {
    key: string;
    id: number;
    name: string;
    discountType: string;
    discountPercentage?: number;
    discountFixedAmount?: number;
    minimumOrderQty?: number;
    autoApply?: boolean;
}

export const DiscountColumns = (): ColumnsType<DiscountDataType> => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { fieldPermissions, currentModule } = useSelector((state: any) => state.reduxData);

    const handleClick = (id: any, eventType: string) => {
        if (eventType === COMMON_TEXTS.DELETE) {
            dispatch(reduxSliceData({ key: 'deleteModalId', data: id }));
            dispatch(addOpenModal('deleteModal'));
        } else if (eventType === COMMON_TEXTS.LIKE) {
            message.info(`${id} liked successfully!`);
        } else {
            router.push(`/${currentModule}/${eventType}/${id}`);
            dispatch(reduxSliceData({ key: 'eventType', data: eventType }));
            dispatch(reduxSliceData({ key: 'eventId', data: id }));
        }
    };

    const columns: ColumnsType<DiscountDataType> = [
        {
            title: 'Sr. No.',
            dataIndex: 'id',
            key: 'id',
            width: 80,
            sorter: { compare: commonSorter('id'), multiple: 1 },
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            fixed: 'left',
            sorter: { compare: commonSorter('name'), multiple: 1 },
        },
        {
            title: 'Discount Type',
            dataIndex: 'discountType',
            key: 'discountType',
            sorter: { compare: commonSorter('discountType'), multiple: 1 },
        },
        {
            title: 'Discount (%)',
            dataIndex: 'discountPercentage',
            key: 'discountPercentage',
            sorter: { compare: commonSorter('discountPercentage'), multiple: 1 },
        },
        {
            title: 'Fixed Amount',
            dataIndex: 'discountFixedAmount',
            key: 'discountFixedAmount',
            sorter: { compare: commonSorter('discountFixedAmount'), multiple: 1 },
        },
        {
            title: 'Min. Order Qty',
            dataIndex: 'minimumOrderQty',
            key: 'minimumOrderQty',
            sorter: { compare: commonSorter('minimumOrderQty'), multiple: 1 },
        },
        {
            title: 'Auto Apply',
            dataIndex: 'autoApply',
            key: 'autoApply',
            render: (value: boolean) => value ? <Tag color="green">Yes</Tag> : <Tag>No</Tag>,
        },
        {
            title: 'Action',
            dataIndex: 'action',
            key: 'action',
            width: 180,
            render: (_: any, record: DiscountDataType) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        <Button title="View" className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.VIEW)}>
                            {vieweyeIcon}
                        </Button>
                        {canUpdate && (
                            <Button title="Edit" className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.EDIT)}>
                                {editIcon}
                            </Button>
                        )}
                        {canDelete && (
                            <Button title="Delete" className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.DELETE)}>
                                {dltIcon}
                            </Button>
                        )}
                        <Button title="Like" onClick={() => handleClick(record.key, COMMON_TEXTS.LIKE)} className="btn-outline">
                            <HeartOutlined />
                        </Button>
                    </Flex>
                );
            },
        },
    ];

    return columns;
};

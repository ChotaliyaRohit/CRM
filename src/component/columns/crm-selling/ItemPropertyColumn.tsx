// src/component/columns/ItemPropertyColumns.tsx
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

interface ItemPropertyDataType {
    key: string;
    id: string;
    name: string;
    description: string;
    lastUpdated: string;
}

export const ItemPropertyColumns = (): ColumnsType<ItemPropertyDataType> => {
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

    const columns: ColumnsType<ItemPropertyDataType> = [
        {
            title: 'ID',
            dataIndex: 'itemPropertyMasterId',
            key: 'itemPropertyMasterId',
            fixed: 'left', sorter: {
                compare: commonSorter('itemPropertyMasterId'),
                multiple: 1
            },
        },
        {
            title: 'Name ',
            dataIndex: 'propertyName',
            key: 'propertyName', sorter: {
                compare: commonSorter('ItemPropertyNamer'),
                multiple: 1
            },
        },
        {
            title: ' UOM ',
            dataIndex: 'description',
            key: 'description', sorter: {
                compare: commonSorter('ItemPropertyNamer'),
                multiple: 1
            },
        },

        // {
        //     title: 'Last Updated',
        //     dataIndex: 'lastUpdated',
        //     key: 'lastUpdated',
        // },
        {
            title: 'Action',
            dataIndex: 'action',
            key: 'action',
            width: 300,
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        <Button title="View" className="btn-outline" onClick={() => handleClick(record.itemPropertyMasterId || record.id, COMMON_TEXTS.VIEW)}>
                            {vieweyeIcon}
                        </Button>

                        {canUpdate && <Button
                            title='Edit'
                            onClick={() => handleClick(record.itemPropertyMasterId || record.id, COMMON_TEXTS.EDIT)}
                            className="btn-outline"
                        >
                            {editIcon}
                        </Button>}
                        {canDelete && <Button title='Delete' className="btn-outline" onClick={() => handleClick(record.itemPropertyMasterId || record.id, COMMON_TEXTS.DELETE)}> {dltIcon} </Button>
                        }
                        <Button
                            title='Like'
                            onClick={() => handleClick(record.itemPropertyMasterId || record.id, COMMON_TEXTS.LIKE)}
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
// src/component/columns/masters/VariantColumns.tsx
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

interface VariantDataType {
    key: string;
    id: number;
    productName: string;
    attributeName: string;
    variantName: string;
    variantSpecificCost: number;
}

export const VariantColumns = (): ColumnsType<VariantDataType> => {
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

    const columns: ColumnsType<VariantDataType> = [
        {
            title: 'Sr. No.',
            dataIndex: 'id',
            key: 'id',
            width: 80,
            sorter: { compare: commonSorter('id'), multiple: 1 },
        },
        {
            title: 'Product Name',
            dataIndex: 'productName',
            key: 'productName',
            fixed: 'left',
            sorter: { compare: commonSorter('productName'), multiple: 1 },
        },
        {
            title: 'Attribute Name',
            dataIndex: 'attributeName',
            key: 'attributeName',
            sorter: { compare: commonSorter('attributeName'), multiple: 1 },
        },
        {
            title: 'Variant Name',
            dataIndex: 'variantName',
            key: 'variantName',
            sorter: { compare: commonSorter('variantName'), multiple: 1 },
        },
        {
            title: 'Variant Specific Cost (INR)',
            dataIndex: 'variantSpecificCost',
            key: 'variantSpecificCost',
            sorter: { compare: commonSorter('variantSpecificCost'), multiple: 1 },
        },
        {
            title: 'Action',
            dataIndex: 'action',
            key: 'action',
            width: 150,
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        <Button title="View" className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.VIEW)}>
                            {vieweyeIcon}
                        </Button>
                        {canUpdate && <Button title='Edit' onClick={() => handleClick(record.key, COMMON_TEXTS.EDIT)} className="btn-outline">
                            {editIcon}
                        </Button>}
                        {canDelete && <Button title='Delete' className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.DELETE)}> {dltIcon} </Button>}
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

// src/component/columns/masters/PricingColumns.tsx
import { ColumnsType } from 'antd/es/table';
import { Button, Flex } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { vieweyeIcon, editIcon, dltIcon } from '@/utils/icons/icons';
import { rolePermiListArray } from '@/utils/functions/commonFunction';
import { HeartOutlined } from '@ant-design/icons';

interface PricingDataType {
    key: string;
    id: number;
    customerGroup: string;
    productCode: string;
    price: number;
    lastUpdated: string;
}

export const PricingColumns = (): ColumnsType<PricingDataType> => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { currentModule, fieldPermissions } = useSelector((state: any) => state.reduxData);

    const handleClick = (id: string, type: string) => {
        if (type === COMMON_TEXTS.DELETE) {
            dispatch(reduxSliceData({ key: 'deleteModalId', data: id }));
            dispatch(addOpenModal('deleteModal'));
        } else {
            router.push(`/${currentModule}/${type}/${id}`);
            dispatch(reduxSliceData({ key: 'eventType', data: type }));
            dispatch(reduxSliceData({ key: 'eventId', data: id }));
        }
    };

    return [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: 'Customer Group',
            dataIndex: 'customerGroup',
            key: 'customerGroup',
        },
        {
            title: 'Product/Item Code',
            dataIndex: 'productCode',
            key: 'productCode',
        },
        {
            title: 'Price (INR)',
            dataIndex: 'price',
            key: 'price',
        },
        {
            title: 'Last Updated On',
            dataIndex: 'lastUpdated',
            key: 'lastUpdated',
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
};

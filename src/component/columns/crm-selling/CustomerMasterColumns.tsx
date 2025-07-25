// src/component/columns/CustomerMasterColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons';
import { Flex, Button, message } from 'antd/es';
import { HeartOutlined } from '@ant-design/icons';

interface CustomerMasterDataType {
    key: string;
    srNo: number;
    name: string;
    gstin: string;
    address: string;
    contactPerson: string;
    emailId: string;
    phoneNumber: string;
    customerType: string;
    colorCode: string;
}

export const CustomerMasterColumns = (): ColumnsType<CustomerMasterDataType> => {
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

    const columns: ColumnsType<CustomerMasterDataType> = [

        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
            ellipsis: true,
            className: 'common-width'

        },
        {
            title: 'GSTIN',
            dataIndex: 'gstin',
            key: 'gstin',
            className: 'common-width'

        },
        {
            title: 'Address',
            dataIndex: 'address',
            key: 'address',
            ellipsis: true,
            className: 'common-width'

        },
        {
            title: 'Contact Person',
            dataIndex: 'contactPerson',
            key: 'contactPerson',
            ellipsis: true,
            className: 'common-width'

        },
        {
            title: 'Email Id',
            dataIndex: 'emailId',
            key: 'emailId',
            ellipsis: true,
            className: 'common-width'

        },
        {
            title: 'Phone Number',
            dataIndex: 'phoneNumber',
            key: 'phoneNumber',
            className: 'common-width'

        },
        {
            title: 'Customer Type',
            dataIndex: 'customerType',
            key: 'customerType',
            className: 'common-width'

        },
        {
            title: 'Color Code',
            dataIndex: 'colorCode',
            key: 'colorCode',
            render: (color: string) => (
                <div style={{ backgroundColor: color, width: '20px', height: '20px', borderRadius: '50%', border: '1px solid #ddd' }}></div>
            ),
        },
        {
            title: 'Action',
            dataIndex: 'action',
            key: 'action',
            className: 'common-width',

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
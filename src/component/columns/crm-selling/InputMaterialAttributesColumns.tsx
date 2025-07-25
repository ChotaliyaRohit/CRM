// src/component/columns/InputMaterialAttributesColumns.tsx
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

interface InputMaterialAttributesDataType {
    key: string;
    srNo: number;
    inputMaterial: string;
    primaryAttribute: string;
    additionalAttribute1: string;
    additionalAttribute2: string;
    additionalAttribute3: string;
}

export const InputMaterialAttributesColumns = (): ColumnsType<InputMaterialAttributesDataType> => {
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

    const columns: ColumnsType<InputMaterialAttributesDataType> = [

        {
            title: 'Input Material',
            dataIndex: 'inputMaterial',
            key: 'inputMaterial',
            width: 150,
            ellipsis: true,
        },
        {
            title: 'Primary Attribute',
            dataIndex: 'primaryAttribute',
            key: 'primaryAttribute',
            width: 150,
            ellipsis: true,
        },
        {
            title: 'Additional Attribute-1',
            dataIndex: 'additionalAttribute1',
            key: 'additionalAttribute1',
            width: 180,
            ellipsis: true,
        },
        {
            title: 'Additional Attribute-2',
            dataIndex: 'additionalAttribute2',
            key: 'additionalAttribute2',
            width: 180,
            ellipsis: true,
        },
        {
            title: 'Additional Attribute-3',
            dataIndex: 'additionalAttribute3',
            key: 'additionalAttribute3',
            width: 180,
            ellipsis: true,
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
// src/component/columns/MaterialGradeColumns.tsx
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

interface MaterialGradeDataType {
    key: string;
    srNo: number;
    materialGradeId: string;
    gradeName: string;
    description: string;
}

export const MaterialGradeColumns = (): ColumnsType<MaterialGradeDataType> => {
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

    const columns: ColumnsType<MaterialGradeDataType> = [

        {
            title: 'Material Grade Id',
            dataIndex: 'materialGradeId',
            key: 'materialGradeId',
            width: 150,
            sorter: (a, b) => a.materialGradeId.localeCompare(b.materialGradeId),
        },
        {
            title: 'Material Type ',
            dataIndex: 'gradeName',
            key: 'gradeName',
            width: 150,
            sorter: (a, b) => a.gradeName.localeCompare(b.gradeName),
            ellipsis: true,
        },
        {
            title: 'Material Grade ',
            dataIndex: 'gradeName',
            key: 'gradeName',
            width: 150,
            sorter: (a, b) => a.gradeName.localeCompare(b.gradeName),
            ellipsis: true,
        },
        // {
        //     title: 'Grade Name',
        //     dataIndex: 'gradeName',
        //     key: 'gradeName',
        //     width: 150,
        //     sorter: (a, b) => a.gradeName.localeCompare(b.gradeName),
        //     ellipsis: true,
        // },
        // {
        //     title: 'Description',
        //     dataIndex: 'description',
        //     key: 'description',
        //     width: 300,
        //     ellipsis: true,
        // },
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
// src/component/columns/DepartmentMasterColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons';
import { Flex, Button, message } from 'antd/es';
import { HeartOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';

interface DepartmentMasterDataType {
    key: string;
    srNo: number;
    departmentName: string;
    departmentCode: string;
    hodSupervisor: string;
    departmentChecker: string;
}

export const DepartmentMasterColumns = (): ColumnsType<DepartmentMasterDataType> => {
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

    const columns: ColumnsType<DepartmentMasterDataType> = [

        {
            title: 'Department Name',
            dataIndex: 'departmentName',
            key: 'departmentName',
            width: 200,
            sorter: (a, b) => a.departmentName.localeCompare(b.departmentName),
            ellipsis: true,
        },
        {
            title: 'Department Code',
            dataIndex: 'departmentCode',
            key: 'departmentCode',
            width: 150,
            sorter: (a, b) => a.departmentCode.localeCompare(b.departmentCode),
        },
        {
            title: 'Department HOD/Supervisor',
            dataIndex: 'hodSupervisor',
            key: 'hodSupervisor',
            width: 200,
            ellipsis: true,
        },
        {
            title: 'Department Checker',
            dataIndex: 'departmentChecker',
            key: 'departmentChecker',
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
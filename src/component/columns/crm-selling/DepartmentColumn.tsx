// src/component/columns/masters/DepartmentColumns.tsx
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

interface DepartmentDataType {
    key: string;
    id: string;
    departmentName: string;
    departmentCode: string;
    departmentHOD: string;
    departmentChecker: string;
    lastUpdated: string;
}

export const DepartmentColumns = (): ColumnsType<DepartmentDataType> => {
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

    const columns: ColumnsType<DepartmentDataType> = [
        {
            title: 'Sr. No.',
            dataIndex: 'no',
            key: 'no',
            render: (_: any, __: any, index: number) => index + 1,
            width: 80,
        },
        {
            title: 'Department Name',
            dataIndex: 'departmentName',
            key: 'departmentName',
            fixed: 'left',
            sorter: { compare: commonSorter('departmentName'), multiple: 1 },
        },
        {
            title: 'Department Code',
            dataIndex: 'departmentCode',
            key: 'departmentCode',
            sorter: { compare: commonSorter('departmentCode'), multiple: 1 },
        },
        {
            title: 'Department HOD/Supervisor',
            dataIndex: 'departmentHOD',
            key: 'departmentHOD',
            sorter: { compare: commonSorter('departmentHOD'), multiple: 1 },
        },
        {
            title: 'Department Checker',
            dataIndex: 'departmentChecker',
            key: 'departmentChecker',
            sorter: { compare: commonSorter('departmentChecker'), multiple: 1 },
        },
        {
            title: 'Last Updated',
            dataIndex: 'lastUpdated',
            key: 'lastUpdated',
            sorter: { compare: commonSorter('lastUpdated'), multiple: 1 },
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


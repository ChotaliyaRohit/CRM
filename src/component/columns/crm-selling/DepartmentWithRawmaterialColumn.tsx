// src/component/columns/masters/DepartmentWithRawMaterialColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { Flex, Button } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { editIcon, dltIcon } from '@/utils/icons/icons';
import { rolePermiListArray, commonSorter } from '@/utils/functions/commonFunction';

// Assuming this is the data type for the new columns
interface DepartmentWithRawMaterialDataType {
    key: string;
    srNo: number;
    department: string;
    process: string;
    rawMaterial: string;
    grade: string;
    frequency: number;
    uom: string;
}

export const DepartmentWithRawMaterialColumns = (): ColumnsType<DepartmentWithRawMaterialDataType> => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { currentModule, fieldPermissions } = useSelector((state: any) => state.reduxData);

    const handleClick = (id: string, type: string) => {
        if (type === COMMON_TEXTS.DELETE) {
            dispatch(reduxSliceData({ key: 'deleteModalId', data: id }));
            dispatch(addOpenModal('deleteModal'));
        } else {
            // Updated to handle 'edit' action and navigate to the correct page
            router.push(`/${currentModule}/${type}/${id}`);
            dispatch(reduxSliceData({ key: 'eventType', data: type }));
            dispatch(reduxSliceData({ key: 'eventId', data: id }));
        }
    };

    return [

        {
            title: 'Department',
            dataIndex: 'department',
            key: 'department',
            sorter: { compare: commonSorter('department'), multiple: 1 },
        },
        {
            title: 'Process',
            dataIndex: 'process',
            key: 'process',
            sorter: { compare: commonSorter('process'), multiple: 1 },
        },
        {
            title: 'Raw Material',
            dataIndex: 'rawMaterial',
            key: 'rawMaterial',
            sorter: { compare: commonSorter('rawMaterial'), multiple: 1 },
        },
        {
            title: 'Grade',
            dataIndex: 'grade',
            key: 'grade',
            sorter: { compare: commonSorter('grade'), multiple: 1 },
        },
        {
            title: 'Frequency',
            dataIndex: 'frequency',
            key: 'frequency',
            sorter: { compare: commonSorter('frequency'), multiple: 1 },
        },
        {
            title: 'UOM',
            dataIndex: 'uom',
            key: 'uom',
            sorter: { compare: commonSorter('uom'), multiple: 1 },
        },
        {
            title: 'Actions',
            dataIndex: 'actions',
            key: 'actions',
            width: 150,
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        {canUpdate && (
                            <Button title='Edit' onClick={() => handleClick(record.key, COMMON_TEXTS.EDIT)} className="btn-outline">
                                {editIcon}
                            </Button>
                        )}
                        {canDelete && (
                            <Button title='Delete' className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.DELETE)}>
                                {dltIcon}
                            </Button>
                        )}
                    </Flex>
                );
            },
        },
    ];
};

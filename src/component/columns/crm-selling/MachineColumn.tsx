// src/component/columns/masters/MachineColumns.tsx
import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons';
import { Flex, Button, message, Switch } from 'antd/es';
import { HeartOutlined } from '@ant-design/icons';
import SwitchComponent from '@/component/commons/switchComponent/SwitchComponent';
import service from '@/component/commons/service/service';

interface MachineDataType {
    key: string;
    id: string;
    machineName: string;
    department: string;
    machineType: string;
    workStation: string;
    capacity: string;
    active: boolean;
    lastUpdated: string;
}

export const MachineColumns = (): ColumnsType<MachineDataType> => {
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

    const columns: ColumnsType<MachineDataType> = [
        {
            title: 'Machine ID',
            dataIndex: 'id',
            key: 'id',
            fixed: 'left',
            sorter: { compare: commonSorter('id'), multiple: 1 },
        },
        {
            title: 'Machine Name',
            dataIndex: 'machineName',
            key: 'machineName',
            sorter: { compare: commonSorter('machineName'), multiple: 1 },
        },
        {
            title: 'Department',
            dataIndex: 'department',
            key: 'department',
            sorter: { compare: commonSorter('department'), multiple: 1 },
        },
        {
            title: 'Machine Type',
            dataIndex: 'machineType',
            key: 'machineType',
            sorter: { compare: commonSorter('machineType'), multiple: 1 },
        },
        {
            title: 'Work Station',
            dataIndex: 'workStation',
            key: 'workStation',
            sorter: { compare: commonSorter('workStation'), multiple: 1 },
        },
        {
            title: 'Capacity (per hour)',
            dataIndex: 'capacity',
            key: 'capacity',
            sorter: { compare: commonSorter('capacity'), multiple: 1 },
        },
        {
            title: 'Status',
            dataIndex: 'active',
            render: (_: any, record: any) => (
                <SwitchComponent
                    masterName="Parts"
                    formName='machinepartsdetails'
                    idName="id"
                    idValue={record.id}
                    status={record.active}
                    url={service?.API_URL?.machineparts?.listing}
                    disabled={!rolePermiListArray(fieldPermissions, 'CS')}
                />
            ),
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
                        </Button>  </Flex>
                );
            },
        },
    ];
    return columns;
};

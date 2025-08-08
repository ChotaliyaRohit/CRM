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
    if (eventType === COMMON_TEXTS.VIEW) {
      router.push(`/${currentModule}/${eventType}/${id}`);
      dispatch(reduxSliceData({ key: 'eventType', data: eventType }));
      dispatch(reduxSliceData({ key: 'eventId', data: id }));
    } else if (eventType === COMMON_TEXTS.EDIT) {
      router.push(`/${currentModule}/${eventType}/${id}`);
      dispatch(reduxSliceData({ key: 'eventType', data: eventType }));
      dispatch(reduxSliceData({ key: 'eventId', data: id }));
    }
  };

    const columns: ColumnsType<MachineDataType> = [
      {
      title: 'Machine ID',
      dataIndex: 'machineId',
      key: 'machineId',
      fixed: 'left',
      sorter: {
        compare: commonSorter('machineId'),
        multiple: 1
      },
    },
    {
      title: 'Machine Name',
      dataIndex: 'machineName',
      key: 'machineName',
      sorter: {
        compare: commonSorter('machineName'),
        multiple: 1
      },
    },
    {
      title: 'Main Category',
      dataIndex: 'mainCategory',
      key: 'mainCategory',
      sorter: {
        compare: commonSorter('mainCategory'),
        multiple: 1
      },
    },
    {
      title: 'Sub Category',
      dataIndex: 'subCategory',
      key: 'subCategory',
      sorter: {
        compare: commonSorter('subCategory'),
        multiple: 1
      },
    },
    {
      title: 'Department',
      dataIndex: 'department',
      key: 'department',
      sorter: {
        compare: commonSorter('department'),
        multiple: 1
      },
    },
    {
      title: 'Process',
      dataIndex: 'process',
      key: 'process',
      sorter: {
        compare: commonSorter('process'),
        multiple: 1
      },
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: boolean) => <Switch checked={status} disabled />,
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
      width: 150,
      render: (_: any, record: any) => {
        const canUpdate = rolePermiListArray(fieldPermissions, 'U');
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
          </Flex>
        );
      },
    },
    ];
    return columns;
};

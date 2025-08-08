import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { Button, Flex, message, Switch } from 'antd/es';
import { editIcon, vieweyeIcon } from '@/utils/icons/icons'; // Assuming these icons are available
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
import { useDispatch, useSelector } from 'react-redux';
import { reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/router';

interface ParameterDataType {
  key: string;
  srNo: number;
  parameterName: string;
  uom: string;
  instrument: string;
  description: string;
  actions: string;
}

export const ParameterColumns = (): ColumnsType<ParameterDataType> => {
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

  const columns: ColumnsType<ParameterDataType> = [
    {
      title: 'Sr. No.',
      dataIndex: 'srNo',
      key: 'srNo',
      fixed: 'left',
      sorter: {
        compare: commonSorter('srNo'),
        multiple: 1
      },
    },
    {
      title: 'Parameter Name',
      dataIndex: 'parameterName',
      key: 'parameterName',
      sorter: {
        compare: commonSorter('parameterName'),
        multiple: 1
      },
    },
    {
      title: 'UOM',
      dataIndex: 'uom',
      key: 'uom',
      sorter: {
        compare: commonSorter('uom'),
        multiple: 1
      },
    },
    {
      title: 'Instrument',
      dataIndex: 'instrument',
      key: 'instrument',
      sorter: {
        compare: commonSorter('instrument'),
        multiple: 1
      },
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      sorter: {
        compare: commonSorter('description'),
        multiple: 1
      },
    },
    {
      title: 'Actions',
      dataIndex: 'actions',
      key: 'actions',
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

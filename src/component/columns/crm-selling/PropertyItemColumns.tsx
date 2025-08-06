import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { Button, Flex, message } from 'antd/es';
import { editIcon } from '@/utils/icons/icons'; // Assuming editIcon is available
import { useDispatch, useSelector } from 'react-redux';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';

interface PropertyDataType {
  key: string;
  no: number;
  propertyName: string;
  value: string;
}

export const PropertyColumns = (): ColumnsType<PropertyDataType> => {
  const dispatch = useDispatch();
  const { fieldPermissions, currentModule } = useSelector((state: any) => state.reduxData);

  const handleClick = (recordKey: string) => {
    // You can define what happens when the edit icon is clicked
    // For example, open a modal to edit the property
    message.info(`Editing property with key: ${recordKey}`);
    // dispatch(reduxSliceData({ key: 'editPropertyId', data: recordKey }));
    // dispatch(addOpenModal('editPropertyModal'));
  };

  const columns: ColumnsType<PropertyDataType> = [
    {
      title: 'No.',
      dataIndex: 'no',
      key: 'no',
      fixed: 'left',
      sorter: {
        compare: commonSorter('no'),
        multiple: 1
      },
    },
    {
      title: 'Property Name',
      dataIndex: 'propertyName',
      key: 'propertyName',
      sorter: {
        compare: commonSorter('propertyName'),
        multiple: 1
      },
    },
    {
      title: 'Value',
      dataIndex: 'value',
      key: 'value',
      sorter: {
        compare: commonSorter('value'),
        multiple: 1
      },
    },
    {
      title: '', // Empty title for the action column
      dataIndex: 'action',
      key: 'action',
      width: 50,
      render: (_: any, record: any) => {
        const canUpdate = rolePermiListArray(fieldPermissions, 'U'); // Assuming 'U' permission for update
        return (
          <Flex gap={5} className="action-icon">
            {canUpdate && (
              <Button
                title='Edit'
                onClick={() => handleClick(record.key)}
                className="btn-outline"
              >
                {editIcon}
              </Button>
            )}
          </Flex>
        );
      },
    },
  ];

  return columns;
};

import React from 'react';
import { ColumnsType } from 'antd/es/table';
import { Button, Flex, message } from 'antd/es';
import { HeartOutlined } from '@ant-design/icons';
import { editIcon, dltIcon, vieweyeIcon } from '@/utils/icons/icons'; // Assuming these icons are available
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction'; // Assuming these utility functions are available
import { useDispatch, useSelector } from 'react-redux';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { useRouter } from 'next/navigation';


interface ItemMasterDataType {
  key: string;
  itemCode: string;
  itemFamily: string;
  itemSeries: string;
  itemName: string;
  itemSource: string;
  itemType: string;
  materialName: string; // Assuming "Item Name" from the image is actually Material Name
  materialGrade: string;
  salesUOM: string;
  defaultWarehouse: string;
  // Add any other fields if they become visible or are implied
}

export const ItemMasterColumns = (): ColumnsType<ItemMasterDataType> => {
  const dispatch = useDispatch();
  const router = useRouter(); // Assuming Next.js router for navigation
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

  const columns: ColumnsType<ItemMasterDataType> = [
    {
      title: 'Item Code',
      dataIndex: 'itemCode',
      key: 'itemCode',
      fixed: 'left',
      sorter: {
        compare: commonSorter('itemCode'),
        multiple: 1
      },
    },
    {
      title: 'Item Family',
      dataIndex: 'itemFamily',
      key: 'itemFamily',
      sorter: {
        compare: commonSorter('itemFamily'),
        multiple: 1
      },
    },
    {
      title: 'Item Series',
      dataIndex: 'itemSeries',
      key: 'itemSeries',
      sorter: {
        compare: commonSorter('itemSeries'),
        multiple: 1
      },
    },
    {
      title: 'Item Name',
      dataIndex: 'itemName',
      key: 'itemName',
      sorter: {
        compare: commonSorter('itemName'),
        multiple: 1
      },
    },
    {
      title: 'Item Source',
      dataIndex: 'itemSource',
      key: 'itemSource',
    },
    {
      title: 'Item Type',
      dataIndex: 'itemType',
      key: 'itemType',
    },
    {
      title: 'Material Grade',
      dataIndex: 'materialGrade',
      key: 'materialGrade',
    },
    {
      title: 'Sales UOM',
      dataIndex: 'salesUOM',
      key: 'salesUOM',
    },
    {
      title: 'Default Warehouse',
      dataIndex: 'defaultWarehouse',
      key: 'defaultWarehouse',
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
      width: 300,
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

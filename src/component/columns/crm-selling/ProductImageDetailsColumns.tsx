import React from 'react';
import { ColumnsType } from 'antd/es/table';
import {  message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
interface ProductImageDetailsType {
  key: string;
  product: string;
  qty: string;
  expectedDeliveryDate: string;
  description: string;
}

export const ProductImageDetailsColumns = (): ColumnsType<ProductImageDetailsType> => {
  const dispatch = useDispatch();
  const { fieldPermissions, currentModule } = useSelector((state: any) => state.reduxData);

  const handleClick = (recordKey: string) => {
    // You can define what happens when the edit icon is clicked
    // For example, open a modal to edit the property
    message.info(`Editing property with key: ${recordKey}`);
    // dispatch(reduxSliceData({ key: 'editPropertyId', data: recordKey }));
    // dispatch(addOpenModal('editPropertyModal'));
  };

const columns: ColumnsType<ProductImageDetailsType> = [
    {
      title: 'Attachment Name',
      dataIndex: 'attachmentName',
      key: 'attachmentName',
      sorter: {
        compare: commonSorter('attachmentName'),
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
  ];

  return columns;
};

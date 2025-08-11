import React from 'react';
import { ColumnsType } from 'antd/es/table';
import {  message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import { commonSorter, rolePermiListArray } from '@/utils/functions/commonFunction';
interface RawMaterialType {
  key: string;
  product: string;
  qty: string;
  expectedDeliveryDate: string;
  description: string;
}

export const RawMaterialColumns = (): ColumnsType<RawMaterialType> => {
  const dispatch = useDispatch();
  const { fieldPermissions, currentModule } = useSelector((state: any) => state.reduxData);

  const handleClick = (recordKey: string) => {
    // You can define what happens when the edit icon is clicked
    // For example, open a modal to edit the property
    message.info(`Editing property with key: ${recordKey}`);
    // dispatch(reduxSliceData({ key: 'editPropertyId', data: recordKey }));
    // dispatch(addOpenModal('editPropertyModal'));
  };

const columns: ColumnsType<RawMaterialType> = [
  {
    title: 'Raw Material',
    dataIndex: 'rawMaterial',
    key: 'rawMaterial',
    sorter: {
      compare: commonSorter('rawMaterial'),
      multiple: 1
    },
  },
  {
    title: 'Grade',
    dataIndex: 'grade',
    key: 'grade',
    sorter: {
      compare: commonSorter('grade'),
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
    title: 'Rate',
    dataIndex: 'rate',
    key: 'rate',
    sorter: {
      compare: commonSorter('rate'),
      multiple: 1
    },
  },
];


  return columns;
};

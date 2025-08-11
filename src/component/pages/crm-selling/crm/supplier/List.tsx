// src/component/your_path/SupplierList.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { Form } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '../../CrmCommonHeader';
import {  DUMMY_SUPPLIER_DATA } from '@/dummyData';
import { SupplierColums } from '@/component/columns/crm-selling/SupplierColums';



const SupplierList = () => {
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

  const openAddModal = useSelector((state: any) => state.isModalOpen);
  const [form] = Form.useForm();

  const { eventType } = useSelector((state: any) => state.reduxData);
  const pathname = usePathname()
  const dispatch = useDispatch();
  


  useEffect(() => {
    dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.SUPPLIER }));
  }, [eventType, pathname, dispatch]);



  const handleRowSelect = (selectedRowKeys: React.Key[]) => {
    setSelectedKeys(selectedRowKeys);
  };

  useEffect(() => {
    if (!openAddModal) {
      form.resetFields();
    }
  }, [openAddModal, form]);


  return (
    <>
      <CrmCommonHeader />
      <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
        <CommonTableComponent
          className="customTable shadow-md rounded-[1rem]"
          columns={SupplierColums()}
          data={DUMMY_SUPPLIER_DATA}
          allowInlineEdit={false}
          allowRowSelect={true} // Enable row selection
          onRowSelect={handleRowSelect}
          selectedRowKeys={selectedKeys}
        />
      </Form>
    </>
  );
};

export default SupplierList;

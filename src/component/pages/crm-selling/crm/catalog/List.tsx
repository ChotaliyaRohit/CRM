// src/component/your_path/SupplierList.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { Form, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '../../CrmCommonHeader';
import {  DUMMY_CATALOG_DATA, DUMMY_SUPPLIER_DATA } from '@/dummyData';
import { SupplierColums } from '@/component/columns/crm-selling/SupplierColums';
import CommonImageComponent from '@/component/commons/Image/CommonImage';



const CatalogList = () => {
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

  const [tableData, setTableData] = useState(DUMMY_CATALOG_DATA);

  const { eventType } = useSelector((state: any) => state.reduxData);
  const pathname = usePathname()
  const dispatch = useDispatch();
  


  useEffect(() => {
    dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.CATALOG }));
  }, [eventType, pathname, dispatch]);

console.log("CatalogList eventType", eventType);
console.log("CatalogList pathname", pathname);


  const handleRowSelect = (selectedRowKeys: React.Key[]) => {
    setSelectedKeys(selectedRowKeys);
  };

const handleSaveInlineEdit = async (updatedRecord: any) => {
        // Simulate an API call to save the data
        return new Promise<void>(resolve => {
            setTimeout(() => {
                setTableData(prevData =>
                    prevData.map(row => (row.key === updatedRecord.key ? updatedRecord : row))
                );
                message.success(`Data for ${updatedRecord.name} saved successfully!`);
                resolve();
            }, 500);
        });
    };

  return (
    <>
      <CrmCommonHeader />
      <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
        {/* <CommonTableComponent
          className="customTable shadow-md rounded-[1rem]"
          columns={SupplierColums()}
          data={DUMMY_SUPPLIER_DATA}
          allowInlineEdit={false}
          allowRowSelect={true} // Enable row selection
          onRowSelect={handleRowSelect}
          selectedRowKeys={selectedKeys}
        /> */}

       <CommonImageComponent
        data={tableData}
        onViewProduct={handleSaveInlineEdit}
        selectedRowKeys={selectedKeys}
/>
      </Form>
    </>
  );
};

export default CatalogList;

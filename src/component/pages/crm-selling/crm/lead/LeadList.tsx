// src/component/your_path/LeadList.tsx
'use client';
import React, { useEffect, useState, useMemo } from 'react';
import { Form, Layout, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import SideFilterPanel from '../../CrmSideFilter';
import CrmFilter from '../../CrmFilter';
import CrmCommonHeader from '../../CrmCommonHeader';
import { LeadColumns } from '@/component/columns/crm-selling/LeadColums';
import { useFetchData } from '@/utils/api/useFetchData';
import { useCrudOperations } from '@/utils/api/useCrudOperation';
import { DUMMY_LEAD_LISTING_DATA } from '@/dummyData';

// Define the type for a Lead
interface Lead {
  key: string;
  name: string;
  // ... other lead properties
}

const LeadList = () => {
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

  const { deleteModalId } = useSelector((state: any) => state.reduxData);
  const openAddModal = useSelector((state: any) => state.isModalOpen);
  const [form] = Form.useForm();

  const { eventType } = useSelector((state: any) => state.reduxData);
  const pathname = usePathname()
  const dispatch = useDispatch();
  let tableData = DUMMY_LEAD_LISTING_DATA
  // Use the generic custom hook for data fetching
  // const {
  //   // data:DUMMY_LEAD_LISTING_DATA,
  //   // data:tableData,
  //   loading,
  //   error,
  //   totalItems,
  //   fetchData: fetchLeads
  // } = useFetchData<Lead>('machine-parts',
  //   // , {
  //   //   isPaginated: false // This tells the hook to NOT include pageIndex and pageSize
  //   // }
  // );

  // Pass the module name here

  // Use the generic CRUD hook
  const { deleteItem, updateItem } = useCrudOperations('machine-parts');
  // const { deleteItem, updateItem } = useCrudOperations(MODULES.LEAD);

  useEffect(() => {
    dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.LEAD }));
  }, [eventType, pathname, dispatch]);

  // const handleSaveInlineEdit = async (updatedRecord: any) => {
  //   try {
  //     await updateItem(updatedRecord.key, updatedRecord);
  //     fetchLeads(); // Refresh the table data
  //   } catch (err) {
  //     console.error('Inline edit failed:', err);
  //   }
  // };

  // const handleDeleteRecord = async (id: string) => {
  //   try {
  //     await deleteItem(id);
  //     fetchLeads(); // Refresh the table data
  //     setSelectedKeys([]); // Clear selection
  //     dispatch(reduxSliceData({ key: 'deleteModalId', data: null })); // Close the modal
  //   } catch (err) {
  //     console.error('Delete failed:', err);
  //   }
  // };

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
      <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
        {/* Sidebar Filters */}
        <SideFilterPanel />
        {/* Main Content */}
        <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
          <CrmFilter />
          {/* {error && <div className="text-red-500 text-center">Error: {error}</div>} */}
          <CommonTableComponent
            columns={LeadColumns()}
            data={tableData}
            allowInlineEdit={false}
            allowRowSelect={true} // Enable row selection
            onRowSelect={handleRowSelect}
            selectedRowKeys={selectedKeys}
          />
        </Form>
      </Layout >
    </>
  );
};

export default LeadList;

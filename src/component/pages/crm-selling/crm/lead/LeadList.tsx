'use client';
import React, { useEffect, useState } from 'react';
import { Form, Layout, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import useFetchData from '@/utils/api/customFetchData';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import { DUMMY_LEAD_LISTING_DATA } from '@/dummyData';
import SideFilterPanel from '../../CrmSideFilter';
import CrmFilter from '../../CrmFilter';
import CrmCommonHeader from '../../CrmCommonHeader';
import { LeadColumns } from '@/component/columns/crm-selling/LeadColums';
import service from '@/component/commons/service/service';
const LeadList = () => {
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
  const [tableData, setTableData] = useState(DUMMY_LEAD_LISTING_DATA);

  const { deleteModalId } = useSelector((state: any) => state.reduxData);
  const openAddModal = useSelector((state: any) => state.isModalOpen);
  const [form] = Form.useForm();
  const { addData, updateData, getItemById, } = useFetchData(
    service?.API_URL?.unitList?.listing, true
  );
  const { eventType } = useSelector((state: any) => state.reduxData);
  const pathname = usePathname()
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.LEAD }))
  }, [eventType, pathname])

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

  const handleRowSelect = (selectedRowKeys: React.Key[]) => {
    setSelectedKeys(selectedRowKeys); // Update controlled state
  };

  useEffect(() => {
    if (!openAddModal) {
      form.resetFields();
    }
  }, [openAddModal])

  return (
    <>
      <CrmCommonHeader />
      <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
        {/* Sidebar Filters */}
        <SideFilterPanel />
        {/* Main Content */}
        <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
          <CrmFilter />
          <CommonTableComponent
            columns={LeadColumns()}
            data={tableData}
            allowInlineEdit={false}
            onSaveInlineEdit={handleSaveInlineEdit}
            allowRowSelect={true} // Enable row selection
            onRowSelect={handleRowSelect} // Pass callback for selection changes
            selectedRowKeys={selectedKeys} // (Optional) Pass controlled selected keys
          />
        </Form>
      </Layout >
    </>
  );
};

export default LeadList;

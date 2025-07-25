// src/component/pages/crm/customerMaster/CustomerMasterList.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Form, Layout, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import { CustomerMasterColumns } from '@/component/columns/crm-selling/CustomerMasterColumns';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DUMMY_CUSTOMER_MASTER_ITEMS } from '@/dummyData';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '../../CrmCommonHeader';
import CrmFilter from '../../CrmFilter';
import SideFilterPanel from '../../CrmSideFilter';

const CustomerMasterList: React.FC = () => {
    const { eventType, currentModule } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [tableData, setTableData] = useState(DUMMY_CUSTOMER_MASTER_ITEMS);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const [filterForm] = Form.useForm();

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.CUSTOMER_MASTER }));
    }, [eventType, pathname, dispatch]);

    const handleSaveInlineEdit = async (updatedRecord: any) => {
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

    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };

    const handleFilterFormSubmit = async (values: any) => {
        console.log(`Applying dynamic filters for ${currentModule}:`, values);
        message.success('Dynamic filters applied successfully!');
        const filteredData = DUMMY_CUSTOMER_MASTER_ITEMS.filter(item => {
            const selectCustomer = values.selectCustomer ? String(values.selectCustomer).toLowerCase() : '';
            const searchText = values.searchText ? String(values.searchText).toLowerCase() : '';

            const matchesCustomer = !selectCustomer || String(item.name).toLowerCase().includes(selectCustomer);
            const matchesSearchText = !searchText ||
                String(item.name).toLowerCase().includes(searchText) ||
                String(item.gstin).toLowerCase().includes(searchText) ||
                String(item.address).toLowerCase().includes(searchText) ||
                String(item.contactPerson).toLowerCase().includes(searchText) ||
                String(item.emailId).toLowerCase().includes(searchText) ||
                String(item.phoneNumber).toLowerCase().includes(searchText) ||
                String(item.customerType).toLowerCase().includes(searchText);

            return matchesCustomer && matchesSearchText;
        });
        setTableData(filteredData);
        dispatch(addOpenModal('')); // Close the modal
    };

    const handleFormFailed = (errorInfo: any) => {
        console.error('Dynamic filter form submission failed:', errorInfo);
        message.error('Dynamic filter form submission failed. Please check inputs.');
    };

    return (
        <>
            <CrmCommonHeader addBtnTitle="Add Customer" />
            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                <SideFilterPanel />
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <CrmFilter />
                    <CommonTableComponent
                        columns={CustomerMasterColumns()}
                        data={tableData}
                        allowInlineEdit={false}
                        onSaveInlineEdit={handleSaveInlineEdit}
                        allowRowSelect={true}
                        onRowSelect={handleRowSelect}
                        selectedRowKeys={selectedKeys}
                    />
                </Form>
            </Layout>
        </>
    );
};

export default CustomerMasterList;
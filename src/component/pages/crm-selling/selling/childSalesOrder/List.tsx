// src/component/pages/crm/salesOrder/ChildSalesOrderList.tsx
'use client';

import { SalesOrderColumns } from '@/component/columns/crm-selling/SalesOrderColumns';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DUMMY_CHILD_SALES_ORDER_ITEMS, DUMMY_SALES_ORDER_ITEMS } from '@/dummyData';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { Form, message, Layout } from 'antd/es';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import CrmCommonHeader from '../../CrmCommonHeader';
import { SalesOrdersColumns } from '@/component/columns/crm-selling/SalesOrdersColumns';
import { ChildSalesOrdersColumns } from '@/component/columns/crm-selling/ChildSalesOrdersColumns';


const List = () => {
    const { eventType, currentModule } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [tableData, setTableData] = useState(DUMMY_CHILD_SALES_ORDER_ITEMS);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const [filterForm] = Form.useForm(); // Form instance for the dynamic filter modal

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.CHILD_SALES_ORDER })); // Set current module
    }, [eventType, pathname, dispatch]);

    const handleSaveInlineEdit = async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                setTableData(prevData =>
                    prevData.map(row => (row.key === updatedRecord.key ? updatedRecord : row))
                );
                message.success(`Data for ${updatedRecord.customerName} saved successfully!`);
                resolve();
            }, 500);
        });
    };

    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };

 

    const handleFormFailed = (errorInfo: any) => {
        console.error('Dynamic filter form submission failed:', errorInfo);
        message.error('Dynamic filter form submission failed. Please check inputs.');
    };

    return (
        <>
            <CrmCommonHeader addBtnTitle="Add Sales Order" />
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <CommonTableComponent
                        columns={ChildSalesOrdersColumns()}
                        data={tableData}
                        allowInlineEdit={false}
                        onSaveInlineEdit={handleSaveInlineEdit}
                        allowRowSelect={true}
                        onRowSelect={handleRowSelect}
                        selectedRowKeys={selectedKeys}
                    />
                </Form>
        </>
    );
};

export default List;
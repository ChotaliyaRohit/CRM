'use client';
import React, { useEffect, useState } from 'react';
import { Form, Layout, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DUMMY_ITEM_MASTER_DATA } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '../../CrmCommonHeader';
import CrmFilter from '../../CrmFilter';
import SideFilterPanel from '../../CrmSideFilter';
import { ItemMasterColumns } from '@/component/columns/crm-selling/ItemColumns';
const StockItemList = () => {
    const { eventType } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname()
    const dispatch = useDispatch();
    const [tableData, setTableData] = useState(DUMMY_ITEM_MASTER_DATA);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.STOCKITEM }))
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

    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys); // Update controlled state
    };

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
                        columns={ItemMasterColumns()}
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

export default StockItemList;

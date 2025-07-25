// src/component/pages/crm/marketSegment/MarketSegmentList.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Form, Layout, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DUMMY_MARKET_SEGMENT_ITEMS } from '@/dummyData';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import CrmFilter from '@/component/pages/crm-selling/CrmFilter';
import SideFilterPanel from '@/component/pages/crm-selling/CrmSideFilter';
import { capitalizeFirstLetter } from '@/utils/functions/commonFunction';
import { MarketSegmentColumns } from '@/component/columns/crm-selling/MarketSegmentColumn';

const MarketSegmentList: React.FC = () => {
    const { eventType, currentModule } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [tableData, setTableData] = useState(DUMMY_MARKET_SEGMENT_ITEMS);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const [filterForm] = Form.useForm(); // Form instance for the dynamic filter modal

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.MARKET_SEGMENT }));
    }, [eventType, pathname, dispatch]);

    const handleSaveInlineEdit = async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                setTableData(prevData =>
                    prevData.map(row => (row.key === updatedRecord.key ? updatedRecord : row))
                );
                message.success(`Data for ${updatedRecord.segmentName} saved successfully!`);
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
        const filteredData = DUMMY_MARKET_SEGMENT_ITEMS.filter(item => {
            const field = values.field;
            const condition = values.condition;
            const value = values.value ? String(values.value).toLowerCase() : '';

            if (!value) return true;

            const itemValue = String((item as any)[field] || '').toLowerCase();

            switch (condition) {
                case 'equals':
                    return itemValue === value;
                case 'contains':
                    return itemValue.includes(value);
                case 'startsWith':
                    return itemValue.startsWith(value);
                default:
                    return true;
            }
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
            <CrmCommonHeader addBtnTitle="Add Market Segment" />
            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                <SideFilterPanel />
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <CrmFilter />
                    <CommonTableComponent
                        columns={MarketSegmentColumns()}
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

export default MarketSegmentList;
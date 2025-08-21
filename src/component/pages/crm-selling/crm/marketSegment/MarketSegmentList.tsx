// src/component/pages/crm/marketSegment/MarketSegmentList.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Form } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { MarketSegmentColumns } from '@/component/columns/crm-selling/MarketSegmentColumn';
import { useFetchData } from '@/utils/api/useFetchData';
import service from '@/component/commons/service/service';
import { useFilteredData } from '@/hooks/useFilteredData';

const MarketSegmentList: React.FC = () => {
    const { eventType } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.MARKET_SEGMENT }));
    }, [eventType, pathname, dispatch]);
    
    const {
        data,
    } = useFetchData<any>(service.API_URL.marketSegment.listing
        , {
            isPaginated: false, // This tells the hook to NOT include pageIndex and pageSize
            currentModule: MODULES.MARKET_SEGMENT
        }
    );

    const filteredTableData = useFilteredData(data);

    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };

  
    return (
        <>
            <CrmCommonHeader addBtnTitle="Add Market Segment" deleteUrl={service.API_URL.marketSegment.delete}/>
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">   
                    <CommonTableComponent
                        columns={MarketSegmentColumns()}
                        data={filteredTableData}
                        allowInlineEdit={false}
                        allowRowSelect={true}
                        onRowSelect={handleRowSelect}
                        selectedRowKeys={selectedKeys}
                    />
                </Form>
        </>
    );
};

export default MarketSegmentList;
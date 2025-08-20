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
import service from '@/component/commons/service/service';
import { useFilteredData } from '@/hooks/useFilteredData';

// Define the type for a Lead
interface Lead {
  key: string;
  name: string;
  // ... other lead properties
}

const LeadList = () => {
 const { data } = useFetchData<any>(service.API_URL.instrument.listing, { isPaginated: false, currentModule: MODULES.LEAD });
    const filteredTableData = useFilteredData(data);
    const { eventType, currentModule } = useSelector((state: any) => state.reduxData);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const pathname = usePathname();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.LEAD }));
    }, [eventType, pathname, dispatch]);


    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };

 

    const handleFormFailed = (errorInfo: any) => {
        console.error('Dynamic filter form submission failed:', errorInfo);
        message.error('Dynamic filter form submission failed. Please check inputs.');
    };

    return (
        <>
            <CrmCommonHeader deleteUrl={service.API_URL.lead.delete} />
            <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                <CommonTableComponent
                    columns={LeadColumns()}
                    data={filteredTableData}     // Do uncomment when API is ready
                    allowInlineEdit={false}
                    allowRowSelect={true}
                    onRowSelect={handleRowSelect}
                    selectedRowKeys={selectedKeys}
                />
            </Form>
        </>
    );
};

export default LeadList;

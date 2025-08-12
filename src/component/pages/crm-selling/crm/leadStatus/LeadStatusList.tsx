// src/component/pages/crm/opportunityType/LeadStatusList.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Form, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DUMMY_LEAD_LISTING_DATA, DUMMY_LEAD_STATUS_ITEMS } from '@/dummyData';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { LeadStatusColumns } from '@/component/columns/crm-selling/LeadStatusColumn';
import { useFetchData } from '@/utils/api/useFetchData';
import service from '@/component/commons/service/service';

const LeadStatusList: React.FC = () => {
    const { eventType, currentModule } = useSelector((state: any) => state.reduxData);
    const moduleData = useSelector((state: any) => state.reduxData?.[`${currentModule}_data`]) || [];
    console.log(moduleData, 'moduleData');
    const pathname = usePathname();
    const dispatch = useDispatch();
    // const [tableData, setTableData] = useState(DUMMY_LEAD_STATUS_ITEMS);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const [filterForm] = Form.useForm(); // Form instance for the dynamic filter modal
    // Do uncomment when API is ready
    //  const {
    //     // data:DUMMY_LEAD_LISTING_DATA,
    //     data: tableData,
    //     loading,
    //     error,
    //     totalItems,
    //     fetchData: fetchLeads
    //     // } = useFetchData<any>('machine-parts'
    // } = useFetchData<any>(service.API_URL.leadStatus.listing
    //     , {
    //         isPaginated: false // This tells the hook to NOT include pageIndex and pageSize
    //     }
    // ); 
    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.LEAD_STATUS }));
    }, [eventType, pathname, dispatch]);


    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };

    const handleFilterFormSubmit = async (values: any) => {
        console.log(`Applying dynamic filters for ${currentModule}:`, values);
        message.success('Dynamic filters applied successfully!');
        const filteredData = DUMMY_LEAD_STATUS_ITEMS.filter(item => {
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
        // setTableData(filteredData);
        dispatch(addOpenModal('')); // Close the modal
    };

    const handleFormFailed = (errorInfo: any) => {
        console.error('Dynamic filter form submission failed:', errorInfo);
        message.error('Dynamic filter form submission failed. Please check inputs.');
    };

    return (
        <>
            <CrmCommonHeader deleteUrl={service.API_URL.leadStatus.listing} />
            <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                <CommonTableComponent
                    columns={LeadStatusColumns()}
                    data={DUMMY_LEAD_LISTING_DATA}
                    // data={tableData}   //do uncomment while api call
                    allowInlineEdit={false}
                    allowRowSelect={true}
                    onRowSelect={handleRowSelect}
                    selectedRowKeys={selectedKeys}
                />
            </Form>
        </>
    );
};

export default LeadStatusList;
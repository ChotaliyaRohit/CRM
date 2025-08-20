// src/component/pages/masters/ProcessRecipeMasterList.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Form, Layout, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { PROCESS_RECIPE } from '@/dummyData';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { ProcessRecipeMasterColumns } from '@/component/columns/crm-selling/ProcessRecipeMasterColumn';
import { useFetchData } from '@/utils/api/useFetchData';
import service from '@/component/commons/service/service';
import { useFilteredData } from '@/hooks/useFilteredData';

const ProcessRecipeMasterList: React.FC = () => {
    const { eventType } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.PROCESS_RECIPE_MASTER }));
    }, [eventType, pathname, dispatch]);

    const {
        data 
    } = useFetchData<any>(service.API_URL.processRecipes.listing
        , {
            isPaginated: false // This tells the hook to NOT include pageIndex and pageSize
        }
    );
    const filteredTableData = useFilteredData(data);


    const handleRowSelect = (selectedRowKeys: React.Key[]) => {
        setSelectedKeys(selectedRowKeys);
    };



    return (
        <>
            <CrmCommonHeader addBtnTitle="New Recipe" deleteUrl={service.API_URL.processRecipes.delete} />
            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <CommonTableComponent
                        columns={ProcessRecipeMasterColumns()}
                        data={filteredTableData}
                        allowInlineEdit={false}
                        allowRowSelect={true}
                        onRowSelect={handleRowSelect}
                        selectedRowKeys={selectedKeys}
                    />
                </Form>
            </Layout>
        </>
    );
};

export default ProcessRecipeMasterList;

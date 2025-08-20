// src/component/your_path/SupplierList.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { Form, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '../../CrmCommonHeader';
import {  DUMMY_SUPPLIER_DATA } from '@/dummyData';
import { SupplierColums } from '@/component/columns/crm-selling/SupplierColums';
import { useFetchData } from '@/utils/api/useFetchData';
import service from '@/component/commons/service/service';
import { useFilteredData } from '@/hooks/useFilteredData';



const List: React.FC = () => {
    const { data } = useFetchData<any>(service.API_URL.instrument.listing, { isPaginated: false, currentModule: MODULES.SUPPLIER });
    const filteredTableData = useFilteredData(data);
    const { eventType, currentModule } = useSelector((state: any) => state.reduxData);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const pathname = usePathname();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.SUPPLIER }));
    }, [eventType, pathname, dispatch]);


    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };



    return (
        <>
            <CrmCommonHeader deleteUrl={service.API_URL.instrument.delete} />
            <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                <CommonTableComponent
                    columns={SupplierColums()}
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

export default List;

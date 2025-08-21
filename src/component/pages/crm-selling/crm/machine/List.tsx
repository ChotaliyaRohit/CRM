// src/component/pages/masters/MachineList.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Form } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { MachineColumns } from '@/component/columns/crm-selling/MachineColumn';
import service from '@/component/commons/service/service';
import { useFetchData } from '@/utils/api/useFetchData';
import { useFilteredData } from '@/hooks/useFilteredData';
import { reduxSliceData } from '@/redux/features/reduxData';

const MachineList: React.FC = () => {
     const { data } = useFetchData<any>(service.API_URL.instrument.listing, { isPaginated: false, currentModule: MODULES.INSTRUMEENT_MASTER });
    const filteredTableData = useFilteredData(data);
    const { eventType } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.MACHINE }));
    }, [eventType, pathname, dispatch]);

  

    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };

   

    return (
        <>
            <CrmCommonHeader addBtnTitle="Add Machine" deleteUrl={service.API_URL.machine.delete}/>
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <CommonTableComponent
                        columns={MachineColumns()}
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

export default MachineList;
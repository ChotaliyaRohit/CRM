// src/component/pages/crm/opportunityType/LeadTypeList.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Form } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import service from '@/component/commons/service/service';
import { useFetchData } from '@/utils/api/useFetchData';
import { useFilteredData } from '@/hooks/useFilteredData';
import { MaterialGradeColumns } from '@/component/columns/crm-selling/MaterialGradeColumn';

const List: React.FC = () => {
    const { data } = useFetchData<any>(service.API_URL.materialGrade.listing, { isPaginated: false });
    const filteredTableData = useFilteredData(data);
    const { eventType } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const [filterForm] = Form.useForm(); // Form instance for the dynamic filter modal


    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.MATERIAL_GRADE }));
    }, [eventType, pathname, dispatch]);


    const handleRowSelect = (selectedRowKeys: React.Key[]) => {
        setSelectedKeys(selectedRowKeys);
    };



    return (
        <>
            <CrmCommonHeader deleteUrl={service.API_URL.materialGrade.delete} />
            <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                <CommonTableComponent
                    columns={MaterialGradeColumns()}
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
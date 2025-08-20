// src/component/pages/crm/opportunityType/ItemTypeList.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Form } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { ItemTypeColumns } from '@/component/columns/crm-selling/ItemTypeColumn';
import { useFetchData } from '@/utils/api/useFetchData';
import service from '@/component/commons/service/service';
import { useFilteredData } from '@/hooks/useFilteredData';

const ItemTypeList: React.FC = () => {
    const { eventType } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.ITEM_TYPE }));
    }, [eventType, pathname, dispatch]);

     const {
        data,
    } = useFetchData<any>(service.API_URL.itemType.listing
        , {
            isPaginated: false // This tells the hook to NOT include pageIndex and pageSize
        }
    );
  const filteredTableData = useFilteredData(data);



    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };



    return (
        <>
            <CrmCommonHeader addBtnTitle="Add Lead Type" deleteUrl={service.API_URL.itemType.delete}/>
            <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                <CommonTableComponent
                    columns={ItemTypeColumns()}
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

export default ItemTypeList;
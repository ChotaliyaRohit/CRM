'use client';

import React, { useEffect, useState } from 'react';
import { Form } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { SalesStageColumns } from '@/component/columns/crm-selling/SalesStageColumn';
import { useFetchData } from '@/utils/api/useFetchData';
import service from '@/component/commons/service/service';

const SalesStageListPage: React.FC = () => {
    const { eventType } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();

    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const {
        data: tableData,
    } = useFetchData<any>(service.API_URL.salesStages.listing
        , {
            isPaginated: false // This tells the hook to NOT include pageIndex and pageSize
        }
    );
    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.SALES_STAGE })); // Set current module
    }, [eventType, pathname, dispatch]);



    const handleRowSelect = (selectedRowKeys: React.Key[]) => {
        setSelectedKeys(selectedRowKeys);
    };

    return (
        <>
            <CrmCommonHeader />
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <CommonTableComponent
                        columns={SalesStageColumns()}
                        data={tableData}
                        allowInlineEdit={false}
                        allowRowSelect={true} // Enable row selection
                        onRowSelect={handleRowSelect} // Pass callback for selection changes
                        selectedRowKeys={selectedKeys} // (Optional) Pass controlled selected keys
                    />
                </Form>
        </>
    );
};

export default SalesStageListPage;
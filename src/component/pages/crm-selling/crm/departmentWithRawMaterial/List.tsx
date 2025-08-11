// src/component/pages/masters/PricingList.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Form, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DUMMY_DEPARTMENT_WITH_RAW_MATERIAL_DATA } from '@/dummyData';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { DepartmentWithRawMaterialColumns } from '@/component/columns/crm-selling/DepartmentWithRawmaterialColumn';

const List: React.FC = () => {
    const { eventType, currentModule } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [tableData, setTableData] = useState(DUMMY_DEPARTMENT_WITH_RAW_MATERIAL_DATA);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const [filterForm] = Form.useForm();

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.DEPARTMENT_WITH_RAW_MATERIAL }));
    }, [eventType, pathname, dispatch]);

    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };

    const handleFilterFormSubmit = async (values: any) => {
        console.log(`Applying pricing filters for ${currentModule}:`, values);
        message.success('Filters applied!');
        // Implement filter logic later
        dispatch(addOpenModal(''));
    };

    return (
        <>
            <CrmCommonHeader />
            {/* <SideFilterPanel /> */}
            <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                {/* <CrmFilter /> */}
                <CommonTableComponent
                    columns={DepartmentWithRawMaterialColumns()}
                    data={tableData}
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

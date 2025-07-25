// src/component/pages/crm/materialGrade/MaterialGradeList.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Form, Layout, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import { MaterialGradeColumns } from '@/component/columns/crm-selling/MaterialGradeColumn';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DUMMY_MATERIAL_GRADE_ITEMS } from '@/dummyData';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '../../CrmCommonHeader';
import CrmFilter from '../../CrmFilter';
import SideFilterPanel from '../../CrmSideFilter';

const List = () => {
    const { eventType, currentModule } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [tableData, setTableData] = useState(DUMMY_MATERIAL_GRADE_ITEMS);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const [filterForm] = Form.useForm();

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.MATERIAL_GRADE }));
    }, [eventType, pathname, dispatch]);

    const handleSaveInlineEdit = async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                setTableData(prevData =>
                    prevData.map(row => (row.key === updatedRecord.key ? updatedRecord : row))
                );
                message.success(`Data for ${updatedRecord.gradeName} saved successfully!`);
                resolve();
            }, 500);
        });
    };

    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };

    const handleFilterFormSubmit = async (values: any) => {
        console.log(`Applying dynamic filters for ${currentModule}:`, values);
        message.success('Dynamic filters applied successfully!');
        const filteredData = DUMMY_MATERIAL_GRADE_ITEMS.filter(item => {
            const selectGrade = values.selectGrade ? String(values.selectGrade).toLowerCase() : '';
            const searchText = values.searchText ? String(values.searchText).toLowerCase() : '';

            const matchesGrade = !selectGrade || String(item.gradeName).toLowerCase().includes(selectGrade);
            const matchesSearchText = !searchText ||
                String(item.materialGradeId).toLowerCase().includes(searchText) ||
                String(item.gradeName).toLowerCase().includes(searchText) ||
                String(item.description).toLowerCase().includes(searchText);

            return matchesGrade && matchesSearchText;
        });
        setTableData(filteredData);
        dispatch(addOpenModal('')); // Close the modal
    };

    const handleFormFailed = (errorInfo: any) => {
        console.error('Dynamic filter form submission failed:', errorInfo);
        message.error('Dynamic filter form submission failed. Please check inputs.');
    };

    return (
        <>
            <CrmCommonHeader />
            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                <SideFilterPanel />
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <CrmFilter />
                    <CommonTableComponent
                        columns={MaterialGradeColumns()}
                        data={tableData}
                        allowInlineEdit={false}
                        onSaveInlineEdit={handleSaveInlineEdit}
                        allowRowSelect={true}
                        onRowSelect={handleRowSelect}
                        selectedRowKeys={selectedKeys}
                    />
                </Form>
            </Layout>
        </>
    );
};

export default List;
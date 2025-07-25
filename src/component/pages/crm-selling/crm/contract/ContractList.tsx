// src/component/pages/crm/contract/ContractList.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { Form, Layout, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import { ContractColumns } from '@/component/columns/crm-selling/ContractColumn'; // Import Contract columns
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DUMMY_CONTRACT_ITEMS } from '@/dummyData'; // Import Contract dummy data
import { addOpenModal, reduxSliceData } from '@/redux/features/reduxData';
import { COMMON_TEXTS, MODULES } from '@/utils/enums';
import { usePathname, useRouter } from 'next/navigation';
import CrmCommonHeader from '../../CrmCommonHeader';
import CrmFilter from '../../CrmFilter';
import SideFilterPanel from '../../CrmSideFilter';

const ContractList = () => {
    const { eventType, currentModule } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [tableData, setTableData] = useState(DUMMY_CONTRACT_ITEMS);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const router = useRouter()
    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.CONTRACT })); // Set current module to CONTRACT
    }, [eventType, pathname, dispatch]);

    const handleSaveInlineEdit = async (updatedRecord: any) => {
        // Simulate an API call to save the data
        return new Promise<void>(resolve => {
            setTimeout(() => {
                setTableData(prevData =>
                    prevData.map(row => (row.key === updatedRecord.key ? updatedRecord : row))
                );
                message.success(`Data for ${updatedRecord.partyName} saved successfully!`);
                resolve();
            }, 500);
        });
    };

    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };
    const handleClick = (id: any, eventType: string) => {
        if (eventType === COMMON_TEXTS.DELETE) {
            dispatch(
                reduxSliceData({ key: 'deleteModalId', data: id })
            );
            dispatch(addOpenModal('deleteModal'));
        } else {
            router.push(`/${currentModule}/${eventType}/${id}`)
            dispatch(reduxSliceData({ key: 'eventType', data: eventType }))
            dispatch(reduxSliceData({ key: 'eventId', data: id }))
        }
    }

    return (
        <>
            <CrmCommonHeader addBtnTitle="Add Contract" />
            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                {/* Sidebar Filters */}
                <SideFilterPanel />
                {/* Main Content */}
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <CrmFilter />
                    <CommonTableComponent
                        columns={ContractColumns({ handleClick: handleClick })} // Use Contract columns
                        data={tableData}
                        allowInlineEdit={false} // Set to true if you want inline editing on the listing page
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

export default ContractList;
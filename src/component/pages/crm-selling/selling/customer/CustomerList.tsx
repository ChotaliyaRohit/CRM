import React, { useEffect, useState } from 'react';
import { Form, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DUMMY_CUSTOMER_ITEMS } from '@/dummyData';
import { addCloseModal, reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname, useRouter } from 'next/navigation';
import CrmCommonHeader from '../../CrmCommonHeader';
import { CustomerColumns } from '@/component/columns/crm-selling/CustomerColumns';

const List = () => {
    const [form] = Form.useForm();
    const { currentModule, selectedData, eventType } = useSelector((state: any) => state.reduxData);
    const searchText = useSelector((state: any) => state.searchText); // 🔹 Get search text
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [tableData, setTableData] = useState(DUMMY_CUSTOMER_ITEMS);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const router = useRouter();

    useEffect(() => {
        form.resetFields();
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.CUSTOMER }));
    }, [eventType, pathname, dispatch]);

    const handleSaveInlineEdit = async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                setTableData(prevData =>
                    prevData.map(row => (row.key === updatedRecord.key ? updatedRecord : row))
                );
                message.success(`Data for ${updatedRecord.customerName} saved successfully!`);
                resolve();
            }, 500);
        });
    };

    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };

    // -----------------------------
    // 🔹 Filter table data based on searchText
    // -----------------------------
    const filteredData = tableData.filter(item =>
        Object.values(item).some(val =>
            val?.toString().toLowerCase().includes(searchText.toLowerCase())
        )
    );

    return (
        <>
            {/* 🔹 Pass no props; header updates Redux */}
            <CrmCommonHeader />

            <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                <CommonTableComponent
                    columns={CustomerColumns()}
                    data={filteredData} // 🔹 Pass filtered data
                    allowInlineEdit={false}
                    onSaveInlineEdit={handleSaveInlineEdit}
                    allowRowSelect={true}
                    onRowSelect={handleRowSelect}
                    selectedRowKeys={selectedKeys}
                />
            </Form>
        </>
    );
};

export default List;

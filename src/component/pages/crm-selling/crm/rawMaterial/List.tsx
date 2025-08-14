// src/component/pages/crm/opportunityType/LeadTypeList.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Form, message } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DUMMY_LEAD_TYPE_ITEMS } from '@/dummyData';
import { reduxSliceData, addOpenModal } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';

import service from '@/component/commons/service/service';
import { useFetchData } from '@/utils/api/useFetchData';
import { RawMaterialColumns } from '@/component/columns/crm-selling/RawMaterialColumn';
import { useFilteredData } from '@/hooks/useFilteredData';

const List: React.FC = () => {
    const { eventType, currentModule } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const [filterForm] = Form.useForm(); // Form instance for the dynamic filter modal
    const { data } = useFetchData<any>(service.API_URL.rawMaterials.listing, { isPaginated: false });
    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.RAW_MATERIAL }));
    }, [eventType, pathname, dispatch]);
    const filteredTableData = useFilteredData(data);


    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };

    const handleFilterFormSubmit = async (values: any) => {
        console.log(`Applying dynamic filters for ${currentModule}:`, values);
        message.success('Dynamic filters applied successfully!');
        const filteredData = DUMMY_LEAD_TYPE_ITEMS.filter(item => {
            const field = values.field;
            const condition = values.condition;
            const value = values.value ? String(values.value).toLowerCase() : '';

            if (!value) return true;

            const itemValue = String((item as any)[field] || '').toLowerCase();

            switch (condition) {
                case 'equals':
                    return itemValue === value;
                case 'contains':
                    return itemValue.includes(value);
                case 'startsWith':
                    return itemValue.startsWith(value);
                default:
                    return true;
            }
        });
        // setTableData(filteredData);
        dispatch(addOpenModal('')); // Close the modal
    };

    const handleFormFailed = (errorInfo: any) => {
        console.error('Dynamic filter form submission failed:', errorInfo);
        message.error('Dynamic filter form submission failed. Please check inputs.');
    };

    return (
        <>
            <CrmCommonHeader deleteUrl={service.API_URL.rawMaterials.delete} />
            <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                <CommonTableComponent
                    columns={RawMaterialColumns()}
                    // data={DUMMY_LEAD_TYPE_ITEMS}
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
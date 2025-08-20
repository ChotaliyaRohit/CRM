// src/component/pages/crm/prospect/ProspectList.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Form } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { reduxSliceData } from '@/redux/features/reduxData';
import { MODULES } from '@/utils/enums';
import { usePathname } from 'next/navigation';
import CrmCommonHeader from '@/component/pages/crm-selling/CrmCommonHeader';
import { LeadSourceColumns } from '@/component/columns/crm-selling/LeadSourceColumn';
import { useFetchData } from '@/utils/api/useFetchData';
import service from '@/component/commons/service/service';
import _ from 'lodash';
import { useFilteredData } from '@/hooks/useFilteredData';

const LeadSourceListPage: React.FC = () => {
    const { eventType } = useSelector((state: any) => state.reduxData);
    const pathname = usePathname();
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

    useEffect(() => {
        dispatch(reduxSliceData({ key: 'currentModule', data: MODULES.LEAD_SOURCE })); // Set current module
    }, [eventType, pathname, dispatch]);

      const {
        data: leadSourceData,
    } = useFetchData<any>(service.API_URL.leadSource.listing
        , {
            isPaginated: false // This tells the hook to NOT include pageIndex and pageSize
        }
    );
    
 const [tableData, setTableData] = useState(leadSourceData);
  const filteredTableData = useFilteredData(tableData);

    const handleRowSelect = (selectedRowKeys: React.Key[]) => {
        setSelectedKeys(selectedRowKeys);
    };

    
    const moveRow = (dragIndex: number, hoverIndex: number) => {
      console.log("Moving row from index", dragIndex, "to index", hoverIndex);
      // Store previous order
      const prevOrder = tableData.map(item => item.key);

      const newData = _.cloneDeep(tableData);
      const [removed] = newData.splice(dragIndex, 1);
      newData.splice(hoverIndex, 0, removed);

      // Store new order
      const newOrder = newData.map(item => item.key);

      console.log("Previous order:", prevOrder);
      console.log("New order:", newOrder);

      setTableData(newData);
    };

    return (
        <>
            <CrmCommonHeader deleteUrl={service.API_URL.leadSource.delete}/>
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <CommonTableComponent
                        columns={LeadSourceColumns()}
                        data={filteredTableData}
                        allowInlineEdit={false}
                        allowRowSelect={true} // Enable row selection
                        onRowSelect={handleRowSelect} // Pass callback for selection changes
                        selectedRowKeys={selectedKeys} // (Optional) Pass controlled selected keys
                        isDrag={true} // Enable drag and drop
                        moveRow={moveRow} // Pass the moveRow function
                    />
                </Form>
        </>
    );
};

export default LeadSourceListPage;
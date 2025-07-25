'use client';

import { Button, message } from 'antd';
import { useState } from 'react';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import { BuyingColumn } from '@/component/columns/Buying/BuyingColumn';

const PortalUsersTab = () => {
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const [count, setCount] = useState(1);
    const SupplierListingData = Array.from({ length: count }, (_, i) => ({
        key: `${i + 1}`,
        title: `Purchase Request for Item ${i + 1}`,
        status: i % 3 === 0 ? 'Draft' : i % 3 === 1 ? 'Submitted' : 'Approved',
        purpose: 'Purchase',
        requiredBy: `30-05-2025`,
        warehouse: i % 2 === 0 ? 'Stores-S' : 'Stores-P',
        id: `MAT-MR-2025-${String(i + 1).padStart(4, '0')}`,
        daysAgo: `${Math.floor(Math.random() * 10)}d`,
    }));

    const handleAddRow = () => {
        setCount(prevCount => prevCount + 1);
    };

    const handleOpenFilterModal = () => {
        dispatch(addOpenModal('filterModal'));
    }

    const handleSaveInlineEdit = async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                message.success(`Data for ${updatedRecord.name} saved successfully!`);
                resolve();
            }, 500);
        });
    };
    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys); // Update controlled state
    };



    return (
        <>
            <div>
                <p className='mb-4'>Support Portal Users</p>
            </div>
            <CommonTableComponent
                columns={BuyingColumn()}
                data={SupplierListingData}
                allowInlineEdit={true}
                onSaveInlineEdit={handleSaveInlineEdit}
                allowRowSelect={true} // Enable row selection
                onRowSelect={handleRowSelect} // Pass callback for selection changes
                selectedRowKeys={selectedKeys} // (Optional) Pass controlled selected keys
                paginationShow={false}
            />
            <div className='flex mt-5'>
                <div className='flex gap-4'>
                    <Button className='btn-outline' onClick={handleAddRow}>Add Row</Button>
                </div>

            </div>
        </>
    );
}

export default PortalUsersTab;

'use client';

import { Button, Divider, message, Space } from 'antd';

import { useState } from 'react';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { AccountingTabColums } from '@/component/columns/Buying/Supplier/AccountingTabColums';
import { HeartOutlined } from '@ant-design/icons';
import { deleteIcon, editIcon, vieweyeIcon } from '@/utils/icons/icons';


const AccountingTab = () => {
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

    const onhandleEdit = (id: any) => {
        console.log("iiddddddd", id);

    }


    const handleAddRow = () => {
        setCount(prevCount => prevCount + 1);
    };

    const handleOpenFilterModal = () => {
        dispatch(addOpenModal('filterModal'));
    }
    const style: React.CSSProperties = { background: '#0092ff', padding: '8px 0' };
    const listViewMenu = {
        items: [
            { key: '1', label: 'List View' },
            { key: '2', label: 'Grid View' },
        ],
    };
    const handleSaveInlineEdit = async (updatedRecord: any) => {
        // Simulate an API call to save the data
        return new Promise<void>(resolve => {
            setTimeout(() => {
                message.success(`Data for ${updatedRecord.name} saved successfully!`);
                resolve();
            }, 500);
        });
    };
    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };




    return (
        <>
            <div className='grid grid-cols-3 gap-4 mb-5'>
                <SelectBox
                    label="Default Payment Terms Template"
                    name="PaymentTermsTemplate"
                    keyField="value"
                    valueField="label"
                    mode={false}
                    selectOptions={[
                        { value: 'Template 1', label: 'Template 1' },
                        { value: 'Template 2', label: 'Template 2' },
                    ]}
                    selectPlaceholder="Template"
                />
            </div>

            <Divider></Divider>

            <div>
                <h2 style={{ fontSize: "16px", marginBottom: "5px", }} className='font-bold'>Default Accounts</h2>
                <p className='mb-3'>Accounts</p>
                <p className='mb-4'>Mention if non-standard payable account</p>
            </div>
            <CommonTableComponent
                columns={AccountingTabColums()}
                data={SupplierListingData}
                allowInlineEdit={true}
                onSaveInlineEdit={handleSaveInlineEdit}
                allowRowSelect={true}
                paginationShow={false}
                onRowSelect={handleRowSelect}
                selectedRowKeys={selectedKeys}
            />
            <div className='flex mt-5'>
                <div className='flex gap-4'>
                    <Button className='btn-outline' onClick={handleAddRow}>Add Row</Button>
                </div>
            </div>
        </>
    );
}

export default AccountingTab;

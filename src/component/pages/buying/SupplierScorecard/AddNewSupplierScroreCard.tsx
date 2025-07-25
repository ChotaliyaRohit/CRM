'use client';
import React, { useState } from 'react';
import {
    Button,
    Divider,
    Tabs,
    message,
} from 'antd';

import TabPane from 'antd/es/tabs/TabPane';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import { useSelector } from 'react-redux';

import InputBox from '@/component/commons/commonInput/Input';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { BuyingColumn } from '@/component/columns/Buying/BuyingColumn';
import { SupplierScroreCard } from '@/component/columns/SupplierScroreCard';
import CommonHeader from '@/component/commons/commonHeader/CommonHeader';


const AddNewSupplierScroreCard = () => {
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const { modalType, modalTitleName } = useSelector((state: any) => state.reduxData)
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

    const onFinish = () => {
        message.success('Form submitted successfully!');
        dispatch(addOpenModal('commanModal'));
    };

    const handleSaveInlineEdit = async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                message.success(`Data for ${updatedRecord.name} saved successfully!`);
                resolve();
            }, 500);
        });
    };
    const handleAddRow = () => {
        setCount(prevCount => prevCount + 1);
    };
    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys); // Update controlled state
    };


    return (
        <>
            <CommonHeader
                modalOpenKey={null}
                moreOutlinedBtn={false}
                addButtonUrl="/supplier-scorecard/add"
                buttonShowHide={[
                    { key: 'ListViewDrop', show: false },
                    { key: 'ReloadOutlinedBtn', show: false },
                    { key: 'MoreOutlinedBtn', show: false },
                    { key: 'AddButton', show: true },
                    { key: 'AddButtonText', show: 'Save' },
                ]}

            />
            <div className="grid grid-cols-3 gap-4">
                <InputBox
                    label="Supplier"
                    name="Supplier"
                    required={false}
                    inputPlaceholder="Supplier"
                />
                <InputBox
                    label="Evaluation Period"
                    name="EvaluationPeriod"
                    required={true}
                    inputPlaceholder="Evoluation Periad"
                />
            </div>

            <Divider></Divider>

            <h2 className='' style={{ margin: "15px 0 5px 0", fontSize: "16px", fontWeight: "600" }}>Scoring Setup</h2>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <InputBox
                        label="Weighting Function"
                        name="WeightingFunction"
                        required={true}
                        isTextArea={true}
                    />
                    <p>Scorecard variables can be used, as well as: 20 (the total score from that period), 5 (the number of periods to present day)</p>
                </div>
            </div>


            <div>
                <h2 className='' style={{ margin: "15px 0 5px 0", fontSize: "14px", fontWeight: "600" }}>Scoring Standings</h2>
                <CommonTableComponent
                    columns={SupplierScroreCard()}
                    data={SupplierListingData}
                    allowInlineEdit={true}
                    onSaveInlineEdit={handleSaveInlineEdit}
                    allowRowSelect={true} // Enable row selection
                    onRowSelect={handleRowSelect} // Pass callback for selection changes
                    paginationShow={false}
                    selectedRowKeys={selectedKeys}
                />
                <div className='flex mt-5'>
                    <div className='flex gap-4'>
                        <Button className='btn-outline' onClick={handleAddRow}>Add Row</Button>
                    </div>
                </div>
            </div>

            <Divider></Divider>

            <div>
                <h2 className='' style={{ fontSize: "16px", fontWeight: "700" }}>Criteria Setup</h2>
                <h2 className='' style={{ margin: "15px 0 5px 0", fontSize: "14px", fontWeight: "600" }}>Scoring Criteria</h2>
                <CommonTableComponent
                    columns={SupplierScroreCard()}
                    data={SupplierListingData}
                    allowInlineEdit={true}
                    onSaveInlineEdit={handleSaveInlineEdit}
                    allowRowSelect={true} // Enable row selection
                    onRowSelect={handleRowSelect} // Pass callback for selection changes
                    paginationShow={false}
                    selectedRowKeys={selectedKeys}
                />
                <div className='flex mt-5'>
                    <div className='flex gap-4'>
                        <Button className='btn-outline' onClick={handleAddRow}>Add Row</Button>
                    </div>
                </div>
            </div>

        </>
    );
};

export default AddNewSupplierScroreCard;

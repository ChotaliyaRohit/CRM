'use client';
import React, { useState } from 'react';
import {
    Button,
    Checkbox,
    Divider,
    Form,
    Tabs,
    message,
} from 'antd';

import TabPane from 'antd/es/tabs/TabPane';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import { useSelector } from 'react-redux';
// import AddressAndContactTab from './Tab/AddressAndContactTab';
// import TermsTab from './Tab/SettingTab';

import InputBox from '@/component/commons/commonInput/Input';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { BuyingColumn } from '@/component/columns/Buying/BuyingColumn';
import { SupplierScroreCard } from '@/component/columns/SupplierScroreCard';
import TextArea from 'antd/es/input/TextArea';
import CommonHeader from '@/component/commons/commonHeader/CommonHeader';


const AddNewSupplierScroreCardCriteria = () => {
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
                addButtonUrl={null}
                buttonShowHide={[
                    { key: 'ListViewDrop', show: false },
                    { key: 'ReloadOutlinedBtn', show: false },
                    { key: 'MoreOutlinedBtn', show: false },
                    { key: 'AddButton', show: true },
                    { key: 'AddButtonText', show: 'Save' },
                ]}

            />



            <div className="grid grid-cols-3 gap-5">
                <div className="grid grid-cols-1 gap-4">
                    <InputBox
                        label="Criteria Name"
                        name="CriteriaName"
                        required={true}
                        inputPlaceholder="Criteria Name"
                    />

                    <InputBox
                        label="Max Score"
                        name="Max Score"
                        required={true}
                        inputPlaceholder="Max Score"
                    />

                    <InputBox
                        label="Criteria Weight"
                        name="CriteriaWeight"
                        required={false}
                        inputPlaceholder="Criteria Weight"
                    />
                </div>

                <div>
                    <Form.Item
                        label="Criteria Formula"
                        name="CriteriaFormula"
                        className="form-item"
                        required
                    >
                        <TextArea rows={6} placeholder="" />
                    </Form.Item>
                </div>
            </div>
        </>
    );
};

export default AddNewSupplierScroreCardCriteria;

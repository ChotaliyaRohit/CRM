'use client';

import { Input, Button, Layout, Card, message, Select } from 'antd';
import { useState } from 'react';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { Form } from 'antd/lib';
import { filterIcon } from '@/utils/icons/icons';
import Link from 'next/link';
import InputBox from '@/component/commons/commonInput/Input';
import FilterModal from '../../../commons/modal/FilterModal';
import PageNavbar from '../pageNavbar';
import { SupplierGroupColums } from '@/component/columns/SupplierGroupColums';
import BuyingSideFilterPanel from '../BuyingSideFilterPanel';
import CommonHeader from '@/component/commons/commonHeader/CommonHeader';

const { Sider } = Layout;

const SupplierScorecardListing = () => {
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const SupplierListingData = Array.from({ length: 2 }, (_, i) => ({
        key: `${i + 1}`,
        presentSupplierGroup: `Purchase Request for Item ${i + 1}`,
        isGroup: i % 3 === 0 ? 'Draft' : i % 3 === 1 ? 'Submitted' : 'Approved',
    }));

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
            <CommonHeader
                modalOpenKey={null}
                moreOutlinedBtn={false}
                addButtonUrl="/supplier-scorecard/add"
                buttonShowHide={[
                    { key: 'ListViewDrop', show: true },
                    { key: 'ReloadOutlinedBtn', show: true },
                    { key: 'MoreOutlinedBtn', show: true },
                    { key: 'AddButton', show: true },
                    { key: 'AddButtonText', show: 'Add Supplier Scorecard' },
                ]}

            />

            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                {/* Sidebar Filters */}
                <BuyingSideFilterPanel />

                {/* Main Content */}
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <div className='flex justify-between form-inner-filter'>
                        <div className='grid grid-cols-4 gap-4'>
                            <Form.Item className='form-item '>
                                <Input placeholder="ID" />
                            </Form.Item>
                        </div>

                        <div className='flex gap-4 mt-[16px]'>
                            <Button onClick={handleOpenFilterModal} className='btn-outline'>{filterIcon}Filters</Button>
                            <Button className='btn-outline'>Last Updated On</Button>
                        </div>
                    </div>

                    <CommonTableComponent
                        columns={SupplierGroupColums()}
                        data={SupplierListingData}
                        allowInlineEdit={false}
                        onSaveInlineEdit={handleSaveInlineEdit}
                        allowRowSelect={true} // Enable row selection
                        onRowSelect={handleRowSelect} // Pass callback for selection changes
                        selectedRowKeys={selectedKeys} // (Optional) Pass controlled selected keys
                    />
                    <FilterModal
                        className="Testing"
                        title="Filter"
                        body={
                            <Form name="single_filter_form" autoComplete="off" layout="inline" className='grid grid-cols-2 gap-4'>
                                <SelectBox
                                    name="Id"
                                    keyField="value"
                                    valueField="label"
                                    mode={false}
                                    required={true}
                                    selectOptions={[
                                        { value: 'Ajay', label: '1' },
                                        { value: 'Padharia', label: '2' },
                                    ]}
                                    selectPlaceholder="Select ID"
                                />
                                <SelectBox
                                    name="Equals"
                                    keyField="value"
                                    valueField="label"
                                    mode={false}
                                    required={true}
                                    selectOptions={[
                                        { value: 'Ajay', label: '1' },
                                        { value: 'Padharia', label: '2' },
                                    ]}
                                    selectPlaceholder="Select Equals"
                                />

                                <SelectBox
                                    name="Equals"
                                    keyField="value"
                                    valueField="label"
                                    mode={false}
                                    required={true}
                                    selectOptions={[
                                        { value: 'Ajay', label: '1' },
                                        { value: 'Padharia', label: '2' },
                                    ]}
                                    selectPlaceholder="Select Equals"
                                />
                                <Form.Item name="value" rules={[{ required: true }]} className='form-item'>
                                    <Input placeholder="input text" />
                                </Form.Item>
                            </Form>
                        }
                    />
                </Form>
            </Layout >
        </>
    );
}

export default SupplierScorecardListing;

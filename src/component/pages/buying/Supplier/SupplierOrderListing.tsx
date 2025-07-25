'use client';

import { Input, Button, Layout, message } from 'antd';
import { useState } from 'react';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { Form } from 'antd/lib';
import { filterIcon } from '@/utils/icons/icons';
import InputBox from '@/component/commons/commonInput/Input';
import { BuyingColumn } from '@/component/columns/Buying/BuyingColumn';
import FilterModal from '../../../commons/modal/FilterModal';
import PageNavbar from '../pageNavbar';
import BuyingSideFilterPanel from '../BuyingSideFilterPanel';
import { SupplierListingColums } from '@/component/columns/Buying/SupplierListingColums';
import BuyingTopFilterPanel from '../BuyingTopFilterPanel';
import CommonHeader from '@/component/commons/commonHeader/CommonHeader';


const SupplierOrderListing = () => {
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const SupplierListingData = Array.from({ length: 2 }, (_, i) => ({
        key: `${i + 1}`,
        supplierName: `Surendra Malviya`,
        status: i % 3 === 0 ? 'Completed' : i % 3 === 1 ? 'Cancelled' : 'Approved',
        date: '14-09-1997'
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
        setSelectedKeys(selectedRowKeys);
    };

    const onhandleEdit = (record: any) => {
        console.log('Edit record:', record);
    }

    return (
        <>
            <CommonHeader
                modalOpenKey={null}
                moreOutlinedBtn={false}
                addButtonUrl="/supplier/add"
                buttonShowHide={[
                    { key: 'ListViewDrop', show: true },
                    { key: 'ReloadOutlinedBtn', show: true },
                    { key: 'MoreOutlinedBtn', show: true },
                    { key: 'AddButton', show: true },
                    { key: 'AddButtonText', show: 'Add Supplier' },
                ]}
            />

            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                {/* Sidebar Filters */}
                <BuyingSideFilterPanel />

                {/* Main Content */}
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <BuyingTopFilterPanel handleOpenFilterModal={handleOpenFilterModal} />

                    <CommonTableComponent
                        columns={SupplierListingColums(onhandleEdit)}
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

export default SupplierOrderListing;

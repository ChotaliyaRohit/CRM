'use client';

import { Input, Button, Layout, Card, message, Select } from 'antd';
import { useState } from 'react';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { Form } from 'antd/lib';
import { filterIcon } from '@/utils/icons/icons';
import FilterModal from '../../../commons/modal/FilterModal';
import PageNavbar from '../pageNavbar';
import { SupplierGroupColums } from '@/component/columns/SupplierGroupColums';
import BuyingSideFilterPanel from '../BuyingSideFilterPanel';
import InputBox from '@/component/commons/commonInput/Input';
import BuyingTopFilterPanel from '../BuyingTopFilterPanel';
import CommonHeader from '@/component/commons/commonHeader/CommonHeader';

const { Sider } = Layout;

const SupplierGroupListing = () => {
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
        // Simulate an API call to save the data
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
                addButtonUrl="/supplier-group/add"
                buttonShowHide={[
                    { key: 'ListViewDrop', show: true },
                    { key: 'ReloadOutlinedBtn', show: true },
                    { key: 'MoreOutlinedBtn', show: true },
                    { key: 'AddButton', show: true },
                    { key: 'AddButtonText', show: 'Add Supplier Group' },
                ]}
            />



            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>
                <BuyingSideFilterPanel />
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <BuyingTopFilterPanel handleOpenFilterModal={handleOpenFilterModal} />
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
                                    name="assignedto"
                                    keyField="value"
                                    valueField="label"
                                    mode={false}
                                    required={false}
                                    selectOptions={[
                                        { label: 'Equals', value: 'equals' },
                                        { label: 'Contains', value: 'contains' },
                                        { label: 'Starts With', value: 'startsWith' },
                                    ]}
                                    selectPlaceholder="Field"
                                />
                                <SelectBox
                                    name="condition"
                                    keyField="value"
                                    valueField="label"
                                    mode={false}
                                    required={false}
                                    selectOptions={[
                                        { label: 'ID', value: 'id' },
                                        { label: 'Name', value: 'name' },
                                        { label: 'Status', value: 'status' },
                                    ]}
                                    selectPlaceholder="Field"
                                />
                                <InputBox
                                    label=""
                                    name="Name"
                                    required
                                    inputPlaceholder="Supplier Group Name"
                                />
                            </Form>
                        }
                    />
                </Form>
            </Layout >
        </>
    );
}

export default SupplierGroupListing;

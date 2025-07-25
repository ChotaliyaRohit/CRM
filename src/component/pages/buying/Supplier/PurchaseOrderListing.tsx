'use client';

import { Input, Button, Layout, Card, Dropdown, message, Select } from 'antd';
import { DownOutlined, MoreOutlined, PlusOutlined, ReloadOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { useState } from 'react';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';

// import FilterModal from './FilterModal';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { Form } from 'antd/lib';
import { filterIcon } from '@/utils/icons/icons';
import Link from 'next/link';
import InputBox from '@/component/commons/commonInput/Input';
import { BuyingColumn } from '@/component/columns/Buying/BuyingColumn';
import FilterModal from '../../../commons/modal/FilterModal';
import PageNavbar from '../pageNavbar';

const { Sider, Content } = Layout;

const SupplierOrderListing = () => {
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const SupplierListingData = Array.from({ length: 2 }, (_, i) => ({
        key: `${i + 1}`,
        title: `Purchase Request for Item ${i + 1}`,
        status: i % 3 === 0 ? 'Draft' : i % 3 === 1 ? 'Submitted' : 'Approved',
        purpose: 'Purchase',
        requiredBy: `30-05-2025`,
        warehouse: i % 2 === 0 ? 'Stores-S' : 'Stores-P',
        id: `MAT-MR-2025-${String(i + 1).padStart(4, '0')}`,
        daysAgo: `${Math.floor(Math.random() * 10)}d`,
    }));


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
        setSelectedKeys(selectedRowKeys); // Update controlled state
    };

    const defaultFields = [
        { label: 'ID', value: 'id' },
        { label: 'Name', value: 'name' },
        { label: 'Status', value: 'status' },
    ];

    const defaultConditions = [
        { label: 'Equals', value: 'equals' },
        { label: 'Contains', value: 'contains' },
        { label: 'Starts With', value: 'startsWith' },
    ];

    return (
        <>

            <PageNavbar
                addButtonTitle="Add Supplier"
                addButtonUrl="/supplier/add"
            />

            <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>

                {/* Sidebar Filters */}
                <Sider width={250} className='inner-sider'>
                    <div style={{ width: '100%' }} className='flex flex-col gap-4'>
                        <Card title="Filter By" size="small">
                            <div className='mb-2'>
                                <Form.Item className='form-item'>
                                    <label htmlFor="">Assigned To</label>
                                </Form.Item>
                                <SelectBox
                                    name="assignedto"
                                    keyField="value"
                                    valueField="label"
                                    mode={false}
                                    required={false}
                                    selectOptions={[
                                        { value: 'jayesh', label: 'jayesh' },
                                        { value: 'jayesh', label: 'chotaliya' },
                                    ]}
                                    selectPlaceholder="Select Assigned"
                                />
                            </div>

                            <div>
                                <Form.Item className='form-item'>
                                    <label htmlFor="">Created By</label>
                                </Form.Item>

                                <SelectBox
                                    name="CreatedBy"
                                    keyField="value"
                                    valueField="label"
                                    mode={false}
                                    required={false}
                                    selectOptions={[
                                        { value: 'Ajay', label: 'Ajay' },
                                        { value: 'Padharia', label: 'Padharia' },
                                    ]}
                                    selectPlaceholder="Select Created By"
                                />
                            </div>

                        </Card>
                        <Card title="Edit Filters" size="small">
                            <Button className='btn-main' block>Tags</Button>
                        </Card>
                        <Card title="Show Tags" size="small">
                            <Form.Item className='form-item'>
                                <Input placeholder="Filter Name" />
                            </Form.Item>
                        </Card>
                    </div>
                </Sider>

                {/* Main Content */}
                <Form layout="vertical" className="mb-[15px] main-form w-[100%]">
                    <div className='flex justify-between form-inner-filter'>
                        <div className='grid grid-cols-4 gap-4'>
                            <Form.Item className='form-item '>
                                <Input placeholder="ID" />
                            </Form.Item>
                            <Form.Item className='form-item '>
                                <Input placeholder="Supplier" />
                            </Form.Item>
                            <Form.Item className='form-item '>
                                <Input placeholder="Supplier Name" />
                            </Form.Item>
                            <Form.Item className='form-item '>
                                <Input placeholder="Company" />
                            </Form.Item>
                            <Form.Item className='form-item '>
                                <Input placeholder="Status" />
                            </Form.Item>
                        </div>

                        <div className='flex gap-4 mt-[16px]'>
                            <Button onClick={handleOpenFilterModal} className='btn-outline'>{filterIcon}Filters</Button>
                            <Button className='btn-outline'>Last Updated On</Button>
                        </div>
                    </div>

                    <CommonTableComponent
                        columns={BuyingColumn()}
                        data={SupplierListingData}
                        allowInlineEdit={true}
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
                                <Form.Item name="field" rules={[{ required: true }]} className='form-item'>
                                    <Select placeholder="Field">
                                        {defaultFields.map((f: any) => (
                                            <Select.Option key={f.value} value={f.value}>
                                                {f.label}
                                            </Select.Option>
                                        ))}
                                    </Select>
                                </Form.Item>
                                <Form.Item name="condition" rules={[{ required: true }]} className='form-item'>
                                    <Select placeholder="Condition">
                                        {defaultConditions.map((c) => (
                                            <Select.Option key={c.value} value={c.value}>
                                                {c.label}
                                            </Select.Option>
                                        ))}
                                    </Select>
                                </Form.Item>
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

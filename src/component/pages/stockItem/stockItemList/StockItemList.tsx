'use client';

import { Input, Button, Layout, Card, Dropdown, message, Select, Checkbox } from 'antd';
import { DownOutlined, MoreOutlined, PlusOutlined, ReloadOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { useState } from 'react';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';

// import FilterModal from './FilterModal';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { ItemGroupListingData } from '@/utils/constant';
import { Form } from 'antd/lib';
import { filterIcon } from '@/utils/icons/icons';
import Link from 'next/link';
import FilterModal from '../../../commons/modal/FilterModal';
import { ItemGroupColumn } from '@/component/columns/itemGroup/ItemGroupColumn';
import CommonModal from '@/component/commons/modal/commonModal';
import InputBox from '@/component/commons/commonInput/Input';

const { Sider, Content } = Layout;

const StockItemList = () => {
    const dispatch = useDispatch();
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const [tableData, setTableData] = useState([
        { key: '1', name: 'John Doe', age: 30, annualRevenue: 15000000, territory: 'North', noOfEmployees: 50, industry: 'tech', city: 'New York' },
        { key: '2', name: 'Jane Smith', age: 24, annualRevenue: 2000000, territory: 'South', noOfEmployees: 10, industry: 'retail', city: 'Los Angeles' },
        { key: '3', name: 'Bob Johnson', age: 45, annualRevenue: 5000000, territory: 'West', noOfEmployees: 25, industry: 'manufacturing', city: 'Chicago' },
    ]);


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
                setTableData(prevData =>
                    prevData.map(row => (row.key === updatedRecord.key ? updatedRecord : row))
                );
                message.success(`Data for ${updatedRecord.name} saved successfully!`);
                resolve();
            }, 500);
        });
    };
    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys); // Update controlled state
    };

  const onFinish = () => {
    dispatch(addOpenModal('addStockItemModal'));
  };

    return (
        <>
            <div className="top-filter flex gap-3">
                <Dropdown menu={listViewMenu}>
                    <Button icon={<UnorderedListOutlined />} className='btn-outline btn-listview'>
                        List View <DownOutlined />
                    </Button>
                </Dropdown>

                <Button className="btn-outline" icon={<ReloadOutlined />} />
                <Button className="btn-outline" icon={<MoreOutlined />} />
                    <Button
                        type="primary"
                        onClick={onFinish}
                        icon={<PlusOutlined />}
                        className="btn-main"
                    >
                        Add Item
                    </Button>
            </div>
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
                        <div className='grid grid-cols-3 gap-x-6 gap-y-4'>
                            <Form.Item className='form-item '>
                                <Input placeholder="ID" />
                            </Form.Item>

                        </div>

                        <div className='flex gap-4 mt-[16px]'>
                            <Checkbox className='flex items-center'>Has Variants</Checkbox>
                            <Button onClick={handleOpenFilterModal} className='btn-outline'>{filterIcon}Filters</Button>
                            <Button className='btn-outline'>Last Updated On</Button>
                        </div>
                    </div>

                    <CommonTableComponent
                        columns={ItemGroupColumn()}
                        data={ItemGroupListingData}
                        allowInlineEdit={true}
                        onSaveInlineEdit={handleSaveInlineEdit}
                        allowRowSelect={true} // Enable row selection
                        onRowSelect={handleRowSelect} // Pass callback for selection changes
                        selectedRowKeys={selectedKeys} // (Optional) Pass controlled selected keys
                    />
                </Form>
                                {/* Add Content */}
           <CommonModal
  onFinish={onFinish}
  modalOpenKey="addStockItemModal"
  className="Testing"
  title="New Item"
  buttonText={['']}
  body={
    <Form layout="vertical" className='grid grid-cols-1 gap-4'>
          <InputBox
            label="Enter item code"
            name="conversionFactor"
            required={false}
            inputPlaceholder="Enter Enter item code"
          />
   
       <InputBox
            label="Enter item group"
            name="conversionFactor"
            required={false}
            inputPlaceholder="Enter Enter item group"
          />

       <InputBox
            label="Default Unit of measure"
            name="unit"
            required={false}
            inputPlaceholder="Enter Enter Nos"
          />

        <Checkbox>Maintain Stock</Checkbox>

        <Checkbox>Is Fixed Asset</Checkbox>

    </Form>
  }
/>

            </Layout >
        </>
    );
}

export default StockItemList;

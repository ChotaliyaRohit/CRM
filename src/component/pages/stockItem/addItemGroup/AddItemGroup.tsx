'use client'
import { Form, Checkbox, Button, Typography, message, Select, Input, DatePicker } from 'antd';
import InputBox from '@/component/commons/commonInput/Input';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { useState } from 'react';
import { DefaultColumns, TaxColumns } from '@/component/columns/itemGroup/editRowModal/EditRowModal';
import FilterModal from '@/component/commons/modal/FilterModal';
import SelectBox from '@/component/commons/selectbox/selectbox';
import TextArea from 'antd/es/input/TextArea';
import { dltIcon } from '@/utils/icons/icons';
import { addOpenModal } from '@/redux/features/reduxData';
import { useDispatch, useSelector } from 'react-redux';
import CommonModal from '@/component/commons/modal/commonModal';
import EditDefaultsForm from './editDefaultsForm/EditDefaultsForm';
import EditTaxForm from './editTaxForm/EditTaxForm';

const { Title } = Typography;

const NewItemGroupForm = () => {
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
  const [defaultsData, setDefaultsData] = useState<any>([]);
  const [editingType, setEditingType] = useState<'defaults' | 'tax' | null>(null);
  const modals = useSelector((state: any) => state.modals);
  console.log("🚀 ~ NewItemGroupForm ~ modals:", modals)

  const [itemGroupDefaults, setItemGroupDefaults] = useState<any>([]);
  const [itemTaxes, setItemTaxes] = useState<any>([]);
  const dispatch = useDispatch();
  const [tableData, setTableData] = useState([
    { key: '1', name: 'John Doe', age: 30, annualRevenue: 15000000, territory: 'North', noOfEmployees: 50, industry: 'tech', city: 'New York' },
    { key: '2', name: 'Jane Smith', age: 24, annualRevenue: 2000000, territory: 'South', noOfEmployees: 10, industry: 'retail', city: 'Los Angeles' },
    { key: '3', name: 'Bob Johnson', age: 45, annualRevenue: 5000000, territory: 'West', noOfEmployees: 25, industry: 'manufacturing', city: 'Chicago' },
  ]);
  const [form] = Form.useForm();

  // Columns for Item Group Defaults


  // Columns for Item Tax

  // Simulate an API call to save the data
  const onInlineEditClick = async () => {
  };

  const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
    setSelectedKeys(selectedRowKeys); // Update controlled state
  };
  const handleAddDefaults = () => {
    const newRow = {
      key: Date.now(),
      no: itemGroupDefaults.length + 1,
      company: '',
      warehouse: '',
      priceList: '',
    };
    setItemGroupDefaults([...itemGroupDefaults, newRow]);
  };

  const handleAddTax = () => {
    const newRow = {
      key: Date.now(),
      no: itemTaxes.length + 1,
      template: '',
      category: '',
      validFrom: '',
      minRate: '',
      maxRate: '',
    };
    setItemTaxes([...itemTaxes, newRow]);
  };
  const handleEditDefaults = (record: any) => {
    setEditingType('defaults');
    dispatch(addOpenModal('defultModalRow'));

  };

  const handleEditTax = (record: any) => {
    setEditingType('tax');
    dispatch(addOpenModal('taxModalRow'));
  };
  const onFinish = () => {
    message.success('Form submitted successfully!');
    dispatch(addOpenModal('defultModalRow'));
  };

  return (

    <div className="flex gap-4">
      <div className="flex flex-col items-center p-2 border rounded-md shadow-sm finished-left-part">
        <div className="w-24 h-24 bg-gray-200 flex items-center justify-center text-xl font-bold rounded">
          FG
        </div>
        <div className="mt-4 w-full flex flex-col gap-2">
          <Button className="btn-outline w-full">+ Assigned to</Button>
          <Button className="btn-outline w-full">+ Attachments</Button>
          <Button className="btn-outline w-full">+ Tags</Button>
          <Button className="btn-outline w-full">+ Share</Button>
        </div>
        <div className="mt-4 flex gap-4 items-center text-sm">
          <span>♡ 0</span>
          <span>💬 0</span>
        </div>
        <Button className="btn-outline mt-2 text-xs px-2">FOLLOW</Button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6 w-full">

        {/* General Settings */}
        <div className="border rounded p-4 shadow-sm">
          <Form form={form} layout="vertical">
            <Title level={4}>General Settings</Title>

            <Form.Item label={<strong>Item Group Name</strong>} name="itemGroupName" required>
              <InputBox
                name="itemGroupName"
                required
                inputPlaceholder="Enter item group name"
                validateAsString
                max={180}
              />
            </Form.Item>

            <Form.Item label={<strong>Parent Item Group</strong>} name="parentItemGroup">
              <InputBox
                name="parentItemGroup"
                inputPlaceholder="Enter parent item group"
              />
            </Form.Item>

            <Form.Item name="isGroup" valuePropName="checked">
              <Checkbox>Is Group</Checkbox>
              <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
                Only leaf nodes are allowed in transaction
              </div>
            </Form.Item>
          </Form>
        </div>

        {/* Item Group Defaults Table */}
        <div className="border rounded p-4 shadow-sm">
          <Title level={5}>Defaults</Title>
          <CommonTableComponent
            columns={DefaultColumns(handleEditDefaults)}
            data={itemGroupDefaults} // default rows here
            allowInlineEdit={false}
            onSaveInlineEdit={onInlineEditClick}
            allowRowSelect
            onRowSelect={handleRowSelect}
            selectedRowKeys={selectedKeys}
          />
          <Button type="dashed" onClick={handleAddDefaults} style={{ marginTop: 8 }}>Add Row</Button>

          {/* Item Tax Table */}
          <Title level={5} style={{ marginTop: 24 }}>Item Tax</Title>
          <CommonTableComponent
            columns={TaxColumns(handleEditTax)}
            data={itemTaxes} // default rows here
            allowInlineEdit={false}
            onSaveInlineEdit={onInlineEditClick}
            allowRowSelect
            onRowSelect={handleRowSelect}
            selectedRowKeys={selectedKeys}
          />
          <Button type="dashed" onClick={handleAddTax} style={{ marginTop: 8 }}>Add Row</Button>

          <div style={{ marginTop: 32 }}>
            <Button type="primary" htmlType="submit">Save</Button>
          </div>
          <CommonModal
            onFinish={onFinish}
            modalOpenKey={editingType === 'defaults' ? 'defultModalRow' : "taxModalRow"}
            className="Testing"
            buttonText={['Insert']}
            title="EDITING ROW #1"
            body={
              editingType === 'defaults' ? <EditDefaultsForm /> : <EditTaxForm />
            }
          />
          <div className="border rounded p-4 shadow-sm">
            <h2 className="font-semibold text-lg mb-2">Comments</h2>
            <Input.TextArea rows={3} placeholder="Type a reply / comment" />
          </div>

          {/* Activity Section */}
          <div className="border rounded p-4 shadow-sm text-sm text-gray-600">
            <h2 className="font-semibold text-lg mb-2">Activity</h2>
            <ul className="list-disc ml-5">
              <li>You last edited this: 11 hours ago</li>
              <li>You created this: 2 days ago</li>
            </ul>
            <Button className="btn-outline mt-3">+ New Email</Button>
          </div>
        </div>

      </div>
    </div>


  );
};

export default NewItemGroupForm;

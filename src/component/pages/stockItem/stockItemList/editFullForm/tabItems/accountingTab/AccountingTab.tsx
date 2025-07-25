import React, { useState } from 'react';
import { Button, Checkbox, Collapse, Divider, Form } from 'antd';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';

const AccountingTab = () => {
  const dispatch = useDispatch();
  const [itemDefaults, setItemDefaults] = useState<any[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

  const handleAddRow = () => {
    const newRow = {
      key: Date.now(),
      no: itemDefaults.length + 1,
      company: '',
      defaultWarehouse: '',
      defaultPriceList: ''
    };
    setItemDefaults([...itemDefaults, newRow]);
  };

  const handleEdit = () => {
    dispatch(addOpenModal('accountingRowModal'));
  };

  const columns = [
    { title: 'No', dataIndex: 'no', key: 'no' },
    { title: 'Company', dataIndex: 'company', key: 'company' },
    { title: 'Default Warehouse', dataIndex: 'defaultWarehouse', key: 'defaultWarehouse' },
    { title: 'Default Price List', dataIndex: 'defaultPriceList', key: 'defaultPriceList' }
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <Form.Item name="enableDeferredExpense" valuePropName="checked">
          <Checkbox>Enable Deferred Expense</Checkbox>
        </Form.Item>
        <Form.Item name="enableDeferredRevenue" valuePropName="checked">
          <Checkbox>Enable Deferred Revenue</Checkbox>
        </Form.Item>
      </div>

      <Divider />

      <Collapse className="mt-5 mb-3" defaultActiveKey={['1']}>
        <Collapse.Panel header="Item Defaults" key="1">
          <CommonTableComponent
            columns={columns}
            data={itemDefaults}
            allowInlineEdit={false}
            allowRowSelect
            onRowSelect={(keys) => setSelectedKeys(keys)}
            selectedRowKeys={selectedKeys}
          />
          <Button type="dashed" onClick={handleAddRow} style={{ marginTop: 8 }}>
            Add Row
          </Button>
        </Collapse.Panel>
      </Collapse>
    </>
  );
};

export default AccountingTab;

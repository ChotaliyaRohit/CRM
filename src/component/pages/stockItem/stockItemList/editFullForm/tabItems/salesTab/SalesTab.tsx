import React, { useState } from 'react';
import { Button, Checkbox, Form } from 'antd';
import InputBox from '@/component/commons/commonInput/Input';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';

const SalesTab = () => {
  const [customerDetails, setCustomerDetails] = useState<any[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

  const handleAddRow = () => {
    const newRow = {
      key: Date.now(),
      customerName: '',
      customerGroup: '',
      refCode: ''
    };
    setCustomerDetails([...customerDetails, newRow]);
  };

  const customerColumns = [
    { title: 'Customer Name', dataIndex: 'customerName', key: 'customerName' },
    { title: 'Customer Group', dataIndex: 'customerGroup', key: 'customerGroup' },
    { title: 'Ref Code', dataIndex: 'refCode', key: 'refCode' }
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <InputBox label="Default Sales Unit of Measure" name="defaultSalesUOM" />
        <InputBox label="Max Discount (%)" name="maxDiscount" />
      </div>

      <Form.Item name="grantCommission" valuePropName="checked">
        <Checkbox>Grant Commission</Checkbox>
      </Form.Item>

      <Form.Item name="allowSales" valuePropName="checked">
        <Checkbox>Allow Sales</Checkbox>
      </Form.Item>

      <CommonTableComponent
        columns={customerColumns}
        data={customerDetails}
        allowInlineEdit={false}
        allowRowSelect
        onRowSelect={(keys) => setSelectedKeys(keys)}
        selectedRowKeys={selectedKeys}
      />
      <Button type="dashed" onClick={handleAddRow} style={{ marginTop: 8 }}>
        Add Row
      </Button>
    </>
  );
};

export default SalesTab;

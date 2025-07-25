import React, { useState } from 'react';
import { Button, Checkbox, Collapse, Divider, Form } from 'antd';
import InputBox from '@/component/commons/commonInput/Input';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';

const PurchasingTab = () => {
  const [supplierItems, setSupplierItems] = useState<any[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

  const handleAddRow = () => {
    const newRow = {
      key: Date.now(),
      supplier: '',
      supplierPartNumber: ''
    };
    setSupplierItems([...supplierItems, newRow]);
  };

  const supplierColumns = [
    { title: 'Supplier', dataIndex: 'supplier', key: 'supplier' },
    { title: 'Supplier Part Number', dataIndex: 'supplierPartNumber', key: 'supplierPartNumber' }
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <InputBox label="Default Purchase Unit of Measure" name="defaultPurchaseUOM" />
        <InputBox label="Lead Time in days" name="leadTimeInDays" />

        <InputBox label="Minimum Order Qty" name="minOrderQty" />
        <InputBox label="Average time taken by the supplier to deliver lead_time" name="avgSupplierLeadTime" />

        <Form.Item name="isCustomerProvided" valuePropName="checked">
          <Checkbox>Is Customer Provided Item</Checkbox>
        </Form.Item>
        <InputBox label="Customer" name="customer" />

        <InputBox label="Minimum quantity should be as per Stock UOM" name="minQtyPerUOM" />
        <InputBox label="Safety Stock" name="safetyStock" />
      </div>

      <Form.Item name="allowPurchase" valuePropName="checked">
        <Checkbox>Allow Purchase</Checkbox>
      </Form.Item>

      <Divider />

      <Collapse defaultActiveKey={['1']} className="mb-5">
        <Collapse.Panel header="Supplier Details" key="1">
        <div className='grid grid-cols-2 gap-4'>
<div className=''>
          <Form.Item name="isDropShip" valuePropName="checked">
            <Checkbox>Delivered by Supplier (Drop Ship)</Checkbox>
          </Form.Item>

</div>
<div>


          <CommonTableComponent
            columns={supplierColumns}
            data={supplierItems}
            allowInlineEdit={false}
            allowRowSelect
            onRowSelect={(keys) => setSelectedKeys(keys)}
            selectedRowKeys={selectedKeys}
          />
          <Button type="dashed" onClick={handleAddRow} style={{ marginTop: 8 }}>
            Add Row
          </Button>
</div>
        </div>
        </Collapse.Panel>
      </Collapse>

      <Divider />

      <Collapse defaultActiveKey={['1']}>
        <Collapse.Panel header="Foreign Trade Details" key="1">
          <div className="grid grid-cols-2 gap-4">
            <InputBox label="Country of Origin" name="countryOfOrigin" />
            <InputBox label="Customs Tariff Number" name="customsTariffNumber" />
          </div>
        </Collapse.Panel>
      </Collapse>
    </>
  );
};

export default PurchasingTab;

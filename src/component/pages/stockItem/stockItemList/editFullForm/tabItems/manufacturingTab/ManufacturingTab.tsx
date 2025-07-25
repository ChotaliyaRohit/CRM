import React from 'react';
import { Checkbox, Form } from 'antd';

const ManufacturingTab = () => {
  return (
    <>
      <Form.Item name="includeInManufacturing" valuePropName="checked">
        <Checkbox>Include Item In Manufacturing</Checkbox>
      </Form.Item>

      <Form.Item name="inspectionBeforeDeliveryManufacturing" valuePropName="checked">
        <Checkbox>Inspection Required before Delivery</Checkbox>
      </Form.Item>
    </>
  );
};

export default ManufacturingTab;

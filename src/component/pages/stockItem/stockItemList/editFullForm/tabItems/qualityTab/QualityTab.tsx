import React from 'react';
import { Checkbox, Form } from 'antd';
import InputBox from '@/component/commons/commonInput/Input';

const QualityTab = () => {
  return (
    <>
      <Form.Item name="inspectionBeforePurchase" valuePropName="checked">
        <Checkbox>Inspection Required before Purchase</Checkbox>
      </Form.Item>

      <InputBox label="Max Discount (%)" name="maxDiscountForQuality" />

      <Form.Item name="inspectionBeforeDelivery" valuePropName="checked">
        <Checkbox>Inspection Required before Delivery</Checkbox>
      </Form.Item>
    </>
  );
};

export default QualityTab;

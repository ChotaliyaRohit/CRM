// src/component/forms/masters/ChildSalesOrdersForm.tsx
import React from "react";
import { Form, Typography, Skeleton, Switch, Button } from "antd/es";
import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";

const { Title } = Typography;

interface ChildSalesOrdersFormProps {
  form: any;
  disabled: boolean;
}

const ChildSalesOrdersForm: React.FC<ChildSalesOrdersFormProps> = ({
  form,
  disabled,
}) => {
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
        <Skeleton active={true} loading={false}>
          <InputBox
            label="Parent SO Number"
            name="parentSONumber"
            disabled={disabled}
            inputPlaceholder="Enter Parent SO Number"
            required
            max={100}
          />
          <InputBox
            label="Quotation Reference No"
            name="quotationReferenceNo"
            disabled={disabled}
            inputPlaceholder="Enter Quotation Reference No."
            required
            max={100}
          />
          <InputBox
            label="Customer Name"
            name="customerName"
            disabled={disabled}
            inputPlaceholder="Enter Customer Name"
            required
            max={100}
          />
          <InputBox
            label="Total Required Quantity"
            name="totalQtyRequired"
            disabled={disabled}
            inputPlaceholder="Enter Total Required Quantity"
            required
            max={100}
          />
          <InputBox
            label="Scheduled Date"
            name="scheduledDate"
            disabled={disabled}
            inputPlaceholder="Enter Scheduled Date"
            max={100}
          />
          <InputBox
            disabled={disabled}
            label="Received Date"
            name="receivedDate"
            inputPlaceholder="Select Received Date"
            max={100}
          />
          <Form.Item label="Attachment" name="attachment" >
            <Button disabled={disabled}>+ Upload</Button>
          </Form.Item>
          <Form.Item
            name="status"
            label="Status"
            valuePropName="checked"
            className="col-span-1"
          >
            <Switch disabled={disabled} />
          </Form.Item>
        </Skeleton>
      </div>
    </div>
  );
};

export default ChildSalesOrdersForm;

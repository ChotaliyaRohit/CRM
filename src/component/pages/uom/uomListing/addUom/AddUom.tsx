'use client'
import React from "react";
import { Form, Button, Checkbox } from "antd";
import InputBox from "@/component/commons/commonInput/Input";

const NewUOMForm = () => {
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    console.log("Form Submitted:", values);
    // You can now call your API or handler
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={{
        enabled: true,
        mustBeWhole: true,
      }}
      style={{
        border: "2px solid #1890ff",
        borderRadius: 8,
        padding: 24,
        marginBottom: 24,
      }}
    >
        <Checkbox>Enabled</Checkbox>


        <InputBox
          inputPlaceholder="Enter UOM Name"
          required
          validateAsString
        />

        <Checkbox>Must be Whole Number</Checkbox>

      <div style={{ textAlign: "right" }}>
        <Button type="default" style={{ marginRight: 8 }}>
          Get Items From
        </Button>
        <Button type="primary" htmlType="submit">
          Save
        </Button>
      </div>
    </Form>
  );
};

export default NewUOMForm;

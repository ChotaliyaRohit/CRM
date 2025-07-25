'use client'
import React from "react";
import { Form, Button, Checkbox } from "antd";
import InputBox from "@/component/commons/commonInput/Input";

const NewAddUFC = () => {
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

       <InputBox
          inputPlaceholder="Category"
          required
          label="Category"
          validateAsString
        />
               <InputBox
          inputPlaceholder="From"
          required

          label="From"
          validateAsString
        />
               <InputBox
          inputPlaceholder="To"
          required
          label="To"
          validateAsString
        />
        <InputBox
          inputPlaceholder="Enter Value"
          required
          label="Value"
          validateAsString
        />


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

export default NewAddUFC;

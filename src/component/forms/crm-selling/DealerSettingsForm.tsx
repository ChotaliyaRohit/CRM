// src/component/forms/dealer/DealerSettingsForm.tsx
import React from 'react';
import { Form, Typography, Checkbox } from 'antd/es';

const { Title } = Typography;

interface DealerSettingsFormProps {
    form: any; // Ant Design form instance
}

const DealerSettingsForm: React.FC<DealerSettingsFormProps> = ({ form }) => {
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Settings</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 ">
                <Form.Item name="allowSalesInvoiceCreationWithoutSalesOrder" valuePropName="checked">
                    <Checkbox>Allow Sales Invoice Creation Without Sales Order</Checkbox>
                </Form.Item>
                <Form.Item name="isFrozen" valuePropName="checked">
                    <Checkbox>Is Frozen</Checkbox>
                </Form.Item>
                <Form.Item name="allowSalesInvoiceCreationWithoutDeliveryNote" valuePropName="checked">
                    <Checkbox>Allow Sales Invoice Creation Without Delivery Note</Checkbox>
                </Form.Item>
                <Form.Item name="disabled" valuePropName="checked">
                    <Checkbox>Disabled</Checkbox>
                </Form.Item>
            </div>
        </div>
    );
};

export default DealerSettingsForm;
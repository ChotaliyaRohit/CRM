// src/component/forms/inputMaterialAttributes/InputMaterialAttributesDetailsForm.tsx
import React, { useState } from 'react';
import { Form, Typography, Checkbox, Button, Space } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { commonOptions } from '@/utils/constant'; // Assuming options for input material

const { Title } = Typography;

interface InputMaterialAttributesDetailsFormProps {
    form: any; // Ant Design form instance
    disabled?: boolean;
}

const InputMaterialAttributesDetailsForm: React.FC<InputMaterialAttributesDetailsFormProps> = ({ form, disabled }) => {
    // State to manage dynamic additional attributes
    const [additionalAttributes, setAdditionalAttributes] = useState([
        { name: 'additionalAttribute1', label: 'Additional Attribute-1', mandatoryName: 'mandatory1' },
    ]);

    const addAdditionalAttribute = () => {
        const newIndex = additionalAttributes.length + 1;
        setAdditionalAttributes([
            ...additionalAttributes,
            { name: `additionalAttribute${newIndex}`, label: `Additional Attribute-${newIndex}`, mandatoryName: `mandatory${newIndex}` },
        ]);
    };

    const removeAdditionalAttribute = (indexToRemove: number) => {
        setAdditionalAttributes(additionalAttributes.filter((_, index) => index !== indexToRemove));
    };

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">New Attributes</Title>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox disabled={disabled} keyField='label' valueField='value' label="Input Material ID *" name="inputMaterialId" selectOptions={commonOptions.filter(opt => ['Steel Coil', 'Steel Sheet', 'Aluminum Bar'].includes(opt.label))} selectPlaceholder="Select Input Material ID" rules={[{ required: true, message: 'Input Material ID is required!' }]} />
                <InputBox disabled={disabled} isTextArea label="Input Material Description" name="inputMaterialDescription" inputPlaceholder="Enter Description" rows={3} autoSize={{ minRows: 3, maxRows: 5 }} />

                <InputBox disabled={disabled} label="Primary Attribute *" name="primaryAttribute" inputPlaceholder="Enter Primary Attribute" rules={[{ required: true, message: 'Primary Attribute is required!' }]} />
                {/* <Form.Item name="primaryAttributeMandatory" valuePropName="checked">
                    <Checkbox>Mandatory</Checkbox>
                </Form.Item> */}

                {additionalAttributes.map((attr, index) => (
                    <React.Fragment key={attr.name}>
                        <Space className="col-span-full w-full justify-between items-center">
                            <InputBox disabled={disabled} label={attr.label} name={attr.name} inputPlaceholder={`Enter ${attr.label}`} className="flex-grow" />
                            {additionalAttributes.length > 1 && (
                                <MinusCircleOutlined onClick={() => removeAdditionalAttribute(index)} className="text-red-500 cursor-pointer text-lg" />
                            )}
                        </Space>
                        <Form.Item name={attr.mandatoryName} valuePropName="checked" className="col-span-1">
                            <Checkbox disabled={disabled}> Mandatory</Checkbox>
                        </Form.Item>
                    </React.Fragment>
                ))}

                {!disabled && <Button type="dashed" onClick={addAdditionalAttribute} block icon={<PlusOutlined />} className="mt-4 col-span-full">
                    Add Additional Attribute
                </Button>}
            </div>
        </div>
    );
};

export default InputMaterialAttributesDetailsForm;
// src/component/forms/rawMaterialSpecification/RawMaterialSpecificationDetailsForm.tsx
import React from 'react';
import { Form, Typography, Checkbox } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming options for customer, supplier, material grade

const { Title } = Typography;

interface RawMaterialSpecificationDetailsFormProps {
    form: any; // Ant Design form instance
    disabled?: boolean;
}

const RawMaterialSpecificationDetailsForm: React.FC<RawMaterialSpecificationDetailsFormProps> = ({ form, disabled }) => {
    const supplierPreference = Form.useWatch('supplierPreference', form);
    const showCheckboxes = supplierPreference === 'By Customer' || supplierPreference === 'Approved Supplier';
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">New Specification</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox disabled={disabled} keyField='label' valueField='value' label="Customer Name *" name="customerName" selectOptions={commonOptions.filter(opt => ['John', 'Mark', 'Jane'].includes(opt.label))} selectPlaceholder="Select Customer" rules={[{ required: true, message: 'Customer Name is required!' }]} />
                <SelectBox disabled={disabled} keyField='label' valueField='value' label="Supplier Preference" name="supplierPreference" selectOptions={commonOptions.filter(opt => ['By Customer', 'Approved Supplier', 'Vendor A'].includes(opt.label))} selectPlaceholder="Select Supplier" />
                <InputBox disabled={disabled} label="Heat Number" name="heatNumber" inputPlaceholder="Enter Heat Number" />
                <SelectBox disabled={disabled} keyField='label' valueField='value' label="Material Grade" name="materialGrade" selectOptions={commonOptions.filter(opt => ['EN8', 'EN10', 'SS304'].includes(opt.label))} selectPlaceholder="Select Material Grade" />
                <InputBox disabled={disabled} label="Coil Number" name="coilNumber" inputPlaceholder="Enter Coil Number" />
                <InputBox disabled={disabled} label="Weight Per Heat Number" name="weightPerHeatNumber" inputPlaceholder="Enter Weight" />
                {showCheckboxes && (
                    <>
                        <Form.Item name="returnRemainingMaterial" valuePropName="checked">
                            <Checkbox>Return Remaining Material</Checkbox>
                        </Form.Item>
                        <Form.Item name="returnScrapMaterial" valuePropName="checked">
                            <Checkbox>Return Scrap Material</Checkbox>
                        </Form.Item>
                    </>
                )}
            </div>
        </div>
    );
};

export default RawMaterialSpecificationDetailsForm;
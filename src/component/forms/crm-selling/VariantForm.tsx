// src/component/forms/masters/VariantForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { DUMMY_ATTRIBUTES } from '@/dummyData';
import { commonOptions } from '@/utils/constant';

const { Title } = Typography;

interface VariantFormProps {
    form: any;
    disabled: boolean;
}

const VariantForm: React.FC<VariantFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <SelectBox
                        label='Select Product'
                        name='productName'
                        keyField='key'
                        valueField='productName'
                        selectOptions={commonOptions}
                        selectPlaceholder='Select Product'
                        disabled={disabled}
                        required
                        rules={[{ required: true, message: 'Product is required!' }]}
                    />
                    <SelectBox
                        label='Select Attribute'
                        name='attributeName'
                        keyField='key'
                        valueField='attributeName'
                        selectOptions={DUMMY_ATTRIBUTES}
                        selectPlaceholder='Select Attribute'
                        disabled={disabled}
                        required
                        rules={[{ required: true, message: 'Attribute is required!' }]}
                    />
                    <InputBox
                        label='Variant Name'
                        name='variantName'
                        disabled={disabled}
                        inputPlaceholder='Enter Variant Name'
                        required
                        rules={[{ required: true, message: 'Variant Name is required!' }]}
                        max={100}
                    />
                    <InputBox
                        label='Variant - Specific Cost'
                        name='variantSpecificCost'
                        disabled={disabled}
                        inputPlaceholder='Enter Variant Specific Cost'
                        required
                        rules={[{ required: true, message: 'Variant Specific Cost is required!' }]}
                        max={100}
                    />
                    <InputBox
                        label='Description'
                        name='description'
                        disabled={disabled}
                        inputPlaceholder='Enter Description'
                        rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        isTextArea
                        max={500}
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default VariantForm;

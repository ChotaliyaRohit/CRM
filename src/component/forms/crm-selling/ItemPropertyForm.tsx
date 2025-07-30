// src/component/forms/ItemPropertyForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';

const { Title } = Typography;

interface ItemPropertyFormProps {
    form: any; // Ant Design form instance
    disabled: boolean;
}

const ItemPropertyForm: React.FC<ItemPropertyFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    {/* <InputBox
                        disabled={disabled}
                        label="Item Type Name"
                        name="name"
                        inputPlaceholder="Enter item type name"
                        required
                        // rules={[{ required: true, message: 'Name is required!' }]}
                        max={100}
                    /> */}
                    <SelectBox
                        disabled={disabled}
                        label="Item Property"
                        name="itemProperty"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={false}
                        selectOptions={[
                            { value: 'Height', label: 'height' },
                            { value: 'Weight', label: 'weight' },
                        ]}
                        selectPlaceholder="Select Item Property"
                    />
                    <InputBox
                        label='PropertyUOM'
                        name='propertyUOM'
                        disabled={disabled}
                        inputPlaceholder='Enter PropertyUOM'
                        required
                        rules={[{ required: true, message: 'PropertyUOM is required!' }]}
                        max={100}
                    />
                </Skeleton>
            </div>

            {/* <div className="grid grid-cols-1 gap-x-6 gap-y-4 mt-6">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        inputPlaceholder="Enter description"
                        rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        isTextArea
                        label="Description"
                        name="description"
                        max={500}
                    />

                    <InputBox
                        label="Display Order"
                        name="displayOrder"
                        required
                        inputPlaceholder="Enter display order"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={5}
                        rules={[
                            {
                                pattern: /^[0-9]*$/,
                                message: 'Only numeric characters are allowed',
                            },
                        ]}
                    />
                </Skeleton>
            </div> */}
        </div>
    );
};

export default ItemPropertyForm;
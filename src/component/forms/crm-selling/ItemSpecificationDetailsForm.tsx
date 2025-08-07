// src/component/forms/ItemSpecificationDetailsForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface ItemSpecificationDetailsFormProps {
    form: any; // Ant Design form instance
    disabled: boolean;
}

const ItemSpecificationDetailsForm: React.FC<ItemSpecificationDetailsFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        disabled={disabled}
                        label="Specification Category"
                        name="specificationCategory"
                        inputPlaceholder="Enter Specification Category"
                        required
                        max={100}
                    />
                    <InputBox
                        disabled={disabled}
                        label="Item Specification"
                        name="itemSpecification"
                        inputPlaceholder="Enter Item Specification"
                        required
                        max={100}
                    />
                    <InputBox
                        disabled={disabled}
                        label='Description'
                        name='description'
                        inputPlaceholder='Enter Description'
                    
                        max={500}
                    />
                </Skeleton>
            </div>

          
        </div>
    );
};

export default ItemSpecificationDetailsForm;
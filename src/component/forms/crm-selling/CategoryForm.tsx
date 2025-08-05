// src/component/forms/masters/CategoryForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface CategoryFormProps {
    form: any;
    disabled: boolean;
}

const CategoryForm: React.FC<CategoryFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label='Category Name'
                        name='categoryName'
                        disabled={disabled}
                        inputPlaceholder='Enter Category Name'
                        required
                        rules={[{ required: true, message: 'Category Name is required!' }]}
                        max={100}
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default CategoryForm;

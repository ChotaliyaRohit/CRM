// src/component/forms/filters/CategoryFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const CategoryFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="categoryNameFilter" inputPlaceholder="Enter Category Name" />
            </Skeleton>
        </div>
    );
};

export default CategoryFilterForm;
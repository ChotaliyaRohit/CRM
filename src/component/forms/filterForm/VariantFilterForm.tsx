// src/component/forms/filters/VariantFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const VariantFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="productNameFilter" inputPlaceholder="Enter Product Name" />
                <InputBox name="attributeNameFilter" inputPlaceholder="Enter Attribute Name" />
                <InputBox name="variantNameFilter" inputPlaceholder="Enter Variant Name" />
            </Skeleton>
        </div>
    );
};

export default VariantFilterForm;
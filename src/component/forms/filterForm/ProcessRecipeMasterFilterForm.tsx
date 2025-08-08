// src/component/forms/filters/ProcessRecipeMasterFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const ProcessRecipeMasterFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-3 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="itemCode" inputPlaceholder="Item Code" />
                <InputBox name="materialGrade" inputPlaceholder="Material Grade" />
            </Skeleton>
        </div>
    );
};

export default ProcessRecipeMasterFilterForm;

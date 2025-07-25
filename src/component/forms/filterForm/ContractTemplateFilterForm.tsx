// src/component/forms/filters/ContractTemplateFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const ContractTemplateFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                {/* ID */}
                <InputBox name="contractTemplateIdFilter" inputPlaceholder="Enter ID" />

                {/* Title */}
                <InputBox name="titleFilter" inputPlaceholder="Enter Title" />
            </Skeleton>
        </div>
    );
};

export default ContractTemplateFilterForm;
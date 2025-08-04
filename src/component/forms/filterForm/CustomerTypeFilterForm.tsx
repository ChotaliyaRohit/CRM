// src/component/forms/filters/CustomerTypeFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const CustomerTypeFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="CustomerTypeIdFilter" inputPlaceholder="Enter ID" />
                <InputBox name="nameFilter" inputPlaceholder="Enter Customer Type" />
            </Skeleton>
        </div>
    );
};

export default CustomerTypeFilterForm;
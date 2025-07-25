// src/component/forms/filters/CompanyFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant';

const CompanyFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox label="Company ID" name="companyIdFilter" inputPlaceholder="Enter Company ID" />
                <InputBox label="Company Name" name="companyNameFilter" inputPlaceholder="Enter Company Name" />
                <SelectBox
                    label="Country"
                    name="countryFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['USA', 'Canada', 'UK', 'India'].includes(opt.label))}
                    selectPlaceholder="Select Country"
                />
                <SelectBox
                    label="Status"
                    name="companyStatusFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Active', 'Inactive', 'Prospect'].includes(opt.label))}
                    selectPlaceholder="Select Status"
                />
            </Skeleton>
        </div>
    );
};

export default CompanyFilterForm;
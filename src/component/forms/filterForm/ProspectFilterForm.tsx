// src/component/forms/filters/ProspectFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming you have relevant filter options

const ProspectFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                {/* ID - based on image_6c9977.png */}
                <InputBox name="prospectIdFilter" inputPlaceholder="Enter ID" />

                {/* Company Name - based on image_6c9977.png */}
                <InputBox name="companyNameFilter" inputPlaceholder="Enter Company Name" />

                {/* Industry - based on image_6c9977.png */}
                <SelectBox
                    name="industryFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Technology', 'Manufacturing', 'Retail', 'Healthcare'].includes(opt.label))} // Example options for Industry
                    selectPlaceholder="Select Industry"
                />

                {/* Territory - based on image_6c9977.png */}
                <SelectBox
                    name="territoryFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['North', 'South', 'East', 'West'].includes(opt.label))} // Example options for Territory
                    selectPlaceholder="Select Territory"
                />

                {/* Removed fields not present in the new image (e.g., customerGroupFilter) */}
            </Skeleton>
        </div>
    );
};

export default ProspectFilterForm;
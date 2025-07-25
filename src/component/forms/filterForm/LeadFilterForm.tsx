// src/component/forms/filters/LeadFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant'; // Assuming you have relevant filter options

const LeadFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                {/* ID - based on image_7e536a.png */}
                <InputBox name="leadIdFilter" inputPlaceholder="Enter ID" />

                {/* Job Title - based on image_7e536a.png */}
                <InputBox name="jobTitleFilter" inputPlaceholder="Enter Job Title" />

                {/* Status - based on image_7e536a.png */}
                <SelectBox
                    name="statusFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['New', 'Contacted', 'Qualified', 'Lost'].includes(opt.label))} // Example options for Lead Status
                    selectPlaceholder="Select Status"
                />

                {/* Organization Name - based on image_7e536a.png */}
                <InputBox name="organizationNameFilter" inputPlaceholder="Enter Organization Name" />

                {/* Territory - based on image_7e536a.png */}
                <SelectBox
                    name="territoryFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['North', 'South', 'East', 'West'].includes(opt.label))} // Example options for Territory
                    selectPlaceholder="Select Territory"
                />

                {/* Title - based on image_7e536a.png */}
                <InputBox name="titleFilter" inputPlaceholder="Enter Title" />

                {/* Removed fields not present in the new image (e.g., leadNameFilter, leadSourceFilter) */}
            </Skeleton>
        </div>
    );
};

export default LeadFilterForm;
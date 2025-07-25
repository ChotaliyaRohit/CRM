// src/component/forms/filters/OpportunityFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
// import Datepicker from '@/component/commons/commondatepicker/datepicker'; // Not needed for these specific fields
import { commonOptions } from '@/utils/constant'; // Assuming you have relevant filter options

const OpportunityFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-5 gap-x-6 gap-y-4"> {/* Adjusted grid for better layout */}
            <Skeleton active={true} loading={false}>
                {/* ID - based on image_7e56eb.png */}

                {/* Opportunity From - based on image_7e56eb.png */}
                <InputBox name="opportunityFromFilter" inputPlaceholder="Enter Origin" />

                {/* Party - based on image_7e56eb.png */}
                <SelectBox
                    name="partyFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Customer', 'Prospect', 'Lead'].includes(opt.label))} // Example options for Party
                    selectPlaceholder="Select Party"
                />

                {/* Status - based on image_7e56eb.png */}
                <SelectBox
                    name="statusFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Open', 'Closed Won', 'Closed Lost', 'Pending'].includes(opt.label))} // Example options for Status
                    selectPlaceholder="Select Status"
                />

                {/* Title - based on image_7e56eb.png */}
                <InputBox name="titleFilter" inputPlaceholder="Enter Title" />

                {/* Removed fields not present in the new image */}
                {/* <Datepicker label="Closing Date From" name="closingDateFromFilter" placeholder="Select Date" /> */}
                {/* <Datepicker label="Closing Date To" name="closingDateToFilter" placeholder="Select Date" /> */}
            </Skeleton>
        </div>
    );
};

export default OpportunityFilterForm;
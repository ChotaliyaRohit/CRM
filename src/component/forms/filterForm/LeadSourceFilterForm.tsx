// src/component/forms/filters/LeadSourceFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const LeadSourceFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4"> {/* Using 4 columns for consistency */}
            <Skeleton active={true} loading={false}>
                {/* ID - from image_e5bc93.png */}
                <InputBox name="leadSourceIdFilter" inputPlaceholder="Enter ID" />

                {/* Source Name - from image_e5bc93.png */}
                <InputBox name="sourceNameFilter" inputPlaceholder="Enter Source Name" />

                {/* No other quick filters are immediately apparent from the image */}
            </Skeleton>
        </div>
    );
};

export default LeadSourceFilterForm;
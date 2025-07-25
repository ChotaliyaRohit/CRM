// src/component/forms/filters/SalesStageFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const SalesStageFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4"> {/* Using 4 columns for consistency */}
            <Skeleton active={true} loading={false}>
                {/* ID - from image_d90230.png */}
                <InputBox name="salesStageIdFilter" inputPlaceholder="Enter ID" />

                {/* No other quick filters are immediately apparent from the image */}
            </Skeleton>
        </div>
    );
};

export default SalesStageFilterForm;
// src/component/forms/filters/QuotationFilterForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
// import DatePickerInput from '@/component/commons/commonInput/DatePickerInput';
import { commonOptions } from '@/utils/constant'; // For Order Type options
import Datepicker from '@/component/commons/commondatepicker/datepicker';

const QuotationFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="quotationIdFilter" inputPlaceholder="Enter ID" />
                <InputBox name="titleFilter" inputPlaceholder="Enter Title" />
                <InputBox name="quotationToFilter" inputPlaceholder="Enter Quotation To" />
                <InputBox name="partyFilter" inputPlaceholder="Enter Party" />
                {/* <DatePicker label="Date" name="dateFilter" inputPlaceholder="Select Date" /> */}
                <Datepicker
                    name="startDate"
                    required={true}
                    showTime={false} // Allows time selection
                    format="DD-MMM-YYYY"
                    placeholder="Select date"
                />
                <SelectBox
                    keyField='value'
                    valueField='label'
                    name="orderTypeFilter"
                    selectOptions={commonOptions.filter(opt => ['Sales', 'Service', 'Maintenance'].includes(opt.label))}
                    selectPlaceholder="Select Order Type"
                />
            </Skeleton>
        </div>
    );
};

export default QuotationFilterForm;
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';


const AppointmentFilterForm: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            <Skeleton active={true} loading={false}>
                <InputBox name="appointmentIdFilter" inputPlaceholder="Appointment ID" />
                {/* <SelectBox
                    name="appointmentStatusFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Scheduled', 'Completed', 'Cancelled', 'Rescheduled'].includes(opt.label))}
                    selectPlaceholder="Select Status"
                />
                <InputBox name="customerNameFilter" inputPlaceholder="Enter Customer Name" />
                <Datepicker name="scheduledFromFilter" placeholder="Select Date" />
                <Datepicker name="scheduledToFilter" placeholder="Select Date" />
                <SelectBox
                    name="appointmentWithFilter"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Sales Team', 'Support Team', 'Management', 'Individual'].includes(opt.label))}
                    selectPlaceholder="Select Appointment With"
                /> */}
            </Skeleton>
        </div>
    );
};

export default AppointmentFilterForm;